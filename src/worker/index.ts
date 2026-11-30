import { Hono, type Context } from 'hono'
import { bodyLimit } from 'hono/body-limit'

import { canonicalFor, metaFor } from '../app/lib/seo'

type Env = {
  ASSETS: Fetcher
  DB?: D1Database
  EMAILJS_SERVICE_ID?: string
  EMAILJS_TEMPLATE_ID?: string
  EMAILJS_PUBLIC_KEY?: string
  EMAILJS_PRIVATE_KEY?: string
}

const DEFAULT_TO = 'mail.jkyme@gmail.com'
const CONTACT_TIME_FORMAT = new Intl.DateTimeFormat('en-KE', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
  timeZone: 'Africa/Nairobi',
  timeZoneName: 'short',
})
const META_PAGES = new Set(['/contact', '/support', '/privacy', '/terms'])
const PREVIEW_HOST_SUFFIX = '-preview.freebuff.site'
const PREVIEW_ROBOTS = 'User-agent: *\nDisallow: /\n'
const CONTACT_LIMIT = 3
const CONTACT_WINDOW_MS = 10 * 60 * 1000

function isPreviewRequest(request: Request) {
  return new URL(request.url).hostname.toLowerCase().endsWith(PREVIEW_HOST_SUFFIX)
}

// D1 is the only durable store Sites exposes, so it holds the rate-limit
// counters. The table is created once per Worker isolate on first use.
let schemaReady: Promise<unknown> | undefined

function ensureRateLimitSchema(db: D1Database) {
  if (!schemaReady) {
    schemaReady = db.prepare(`
      CREATE TABLE IF NOT EXISTS contact_rate_limits (
        ip_hash TEXT PRIMARY KEY,
        window_start INTEGER NOT NULL,
        count INTEGER NOT NULL
      )
    `).run()
    schemaReady.catch(() => { schemaReady = undefined })
  }
  return schemaReady
}

function clientIp(c: Context<{ Bindings: Env }>) {
  return c.req.header('cf-connecting-ip') ?? c.req.header('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
}

async function hashIp(ip: string) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip))
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('').slice(0, 32)
}

type RateLimitResult = { allowed: true } | { allowed: false; retryAfter: number }

async function checkContactRateLimit(c: Context<{ Bindings: Env }>): Promise<RateLimitResult> {
  const db = c.env.DB
  if (!db) {
    console.error('contact form: rate limit database is not configured')
    return { allowed: true }
  }

  try {
    await ensureRateLimitSchema(db)
    const now = Date.now()
    const windowStart = Math.floor(now / CONTACT_WINDOW_MS) * CONTACT_WINDOW_MS
    const key = await hashIp(clientIp(c))
    const row = await db.prepare(`
      INSERT INTO contact_rate_limits (ip_hash, window_start, count)
      VALUES (?, ?, 1)
      ON CONFLICT(ip_hash) DO UPDATE SET
        count = CASE
          WHEN contact_rate_limits.window_start = excluded.window_start THEN contact_rate_limits.count + 1
          ELSE 1
        END,
        window_start = excluded.window_start
      RETURNING count
    `).bind(key, windowStart).first<{ count: number }>()

    const count = row?.count ?? 1
    if (count > CONTACT_LIMIT) {
      return { allowed: false, retryAfter: Math.max(1, Math.ceil((windowStart + CONTACT_WINDOW_MS - now) / 1000)) }
    }

    // Keep the table small without adding a write to every submission.
    if (Math.random() < 0.01) {
      const cleanup = db.prepare('DELETE FROM contact_rate_limits WHERE window_start < ?')
        .bind(windowStart - 24 * 60 * 60 * 1000)
        .run()
        .catch((error) => console.error('contact form: rate limit cleanup failed', error))
      try {
        c.executionCtx.waitUntil(cleanup)
      } catch {
        // Local tests have no ExecutionContext; the next request can clean up.
      }
    }

    return { allowed: true }
  } catch (error) {
    // A database outage should not take the contact form down with it.
    console.error('contact form: rate limit check failed', error)
    return { allowed: true }
  }
}

// The SPA shell is the same file for every route, so replace its head tags for
// the pages that have their own metadata before the browser runs any JavaScript.
function withPageMeta(request: Request, response: Response): Response {
  const { pathname } = new URL(request.url)
  if (request.method !== 'GET' || !META_PAGES.has(pathname) || !response.body) return response
  if (!response.headers.get('content-type')?.includes('text/html')) return response

  const { title, description } = metaFor(pathname)
  const canonical = canonicalFor(pathname)
  const headers = new Headers(response.headers)
  for (const header of ['content-length', 'content-encoding', 'etag', 'last-modified']) headers.delete(header)

  return new HTMLRewriter()
    .on('title', { element(element) { element.setInnerContent(title) } })
    .on('meta[name="description"]', { element(element) { element.setAttribute('content', description) } })
    .on('meta[property="og:title"]', { element(element) { element.setAttribute('content', title) } })
    .on('meta[property="og:description"]', { element(element) { element.setAttribute('content', description) } })
    .on('meta[property="og:type"]', { element(element) { element.setAttribute('content', 'website') } })
    .on('meta[property="og:url"]', { element(element) { element.setAttribute('content', canonical) } })
    .on('meta[name="twitter:title"]', { element(element) { element.setAttribute('content', title) } })
    .on('meta[name="twitter:description"]', { element(element) { element.setAttribute('content', description) } })
    .on('link[rel="canonical"]', { element(element) { element.setAttribute('href', canonical) } })
    .transform(new Response(response.body, { status: response.status, statusText: response.statusText, headers }))
}

// The preview shares this build with production, so the host is the only
// reliable switch. Replace the shell's index,follow tag only on that host.
function withPreviewNoIndex(request: Request, response: Response): Response {
  if (!isPreviewRequest(request) || !response.body) return response
  if (!response.headers.get('content-type')?.includes('text/html')) return response

  const headers = new Headers(response.headers)
  for (const header of ['content-length', 'content-encoding', 'etag', 'last-modified']) headers.delete(header)

  return new HTMLRewriter()
    .on('meta[name="robots"]', { element(element) { element.setAttribute('content', 'noindex, nofollow') } })
    .transform(new Response(response.body, { status: response.status, statusText: response.statusText, headers }))
}

const app = new Hono<{ Bindings: Env }>()

app.use('*', async (c, next) => {
  await next()
  if (isPreviewRequest(c.req.raw)) c.header('X-Robots-Tag', 'noindex, nofollow')
})

app.use('/api/*', bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Request is too large.' }, 413) }))

app.get('/api/health', (c) => c.json({ ok: true }))

// Contact form. Validates the brief, then forwards it to my inbox with EmailJS.
// The site keeps no copy of the brief: the only lasting record is the delivered email.
app.post('/api/contact', async (c) => {
  const body = await c.req.json<{ name?: unknown; email?: unknown; message?: unknown; website?: unknown }>().catch(() => null)
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  const email = typeof body?.email === 'string' ? body.email.trim() : ''
  const message = typeof body?.message === 'string' ? body.message.trim() : ''
  const website = typeof body?.website === 'string' ? body.website.trim() : ''

  // Honeypot: the visible form never fills this, so a value means a bot is
  // filling every field. Drop it before validation or any EmailJS request.
  if (website) {
    console.warn('contact form: honeypot field was filled; request dropped')
    return c.json({ error: `Couldn't send your brief. Email ${DEFAULT_TO} directly.` }, 400)
  }

  if (!name || name.length > 100) return c.json({ error: 'Tell me your name.' }, 400)
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return c.json({ error: 'Enter a valid email address.' }, 400)
  if (!message || message.length > 2000) return c.json({ error: 'Write a few words about the project.' }, 400)

  const serviceId = c.env?.EMAILJS_SERVICE_ID
  const templateId = c.env?.EMAILJS_TEMPLATE_ID
  const publicKey = c.env?.EMAILJS_PUBLIC_KEY
  if (!serviceId || !templateId || !publicKey) {
    const missing = [
      !serviceId && 'EMAILJS_SERVICE_ID',
      !templateId && 'EMAILJS_TEMPLATE_ID',
      !publicKey && 'EMAILJS_PUBLIC_KEY',
    ].filter(Boolean).join(', ')
    console.error(`contact form: EmailJS is not configured (missing ${missing})`)
    return c.json({ error: `Couldn't send your brief. Email ${DEFAULT_TO} directly.` }, 503)
  }

  const limit = await checkContactRateLimit(c)
  if (!limit.allowed) {
    c.header('Retry-After', String(limit.retryAfter))
    return c.json({ error: `Too many briefs from this connection. Try again in a few minutes, or email ${DEFAULT_TO} directly.` }, 429)
  }

  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      accessToken: c.env?.EMAILJS_PRIVATE_KEY,
      template_params: {
        name,
        email,
        reply_to: email,
        message,
        time: CONTACT_TIME_FORMAT.format(new Date()),
        from_name: name,
        from_email: email,
      },
    }),
  }).catch(() => null)

  if (!response?.ok) {
    // Setup mistakes (API disabled, wrong key) are worth seeing in the logs.
    // The provider's reply contains no visitor details, unlike the brief itself.
    const detail = response ? await response.text().catch(() => '') : 'network error'
    console.error('contact form: EmailJS request failed', response?.status ?? '', detail.slice(0, 200))
    return c.json({ error: `Couldn't send your brief. Email ${DEFAULT_TO} directly.` }, 502)
  }

  return c.json({ ok: true })
})

app.all('/api/*', (c) => c.json({ error: 'Not found.' }, 404))

app.get('/robots.txt', (c) => (isPreviewRequest(c.req.raw) ? c.text(PREVIEW_ROBOTS, 200, { 'Cache-Control': 'no-store' }) : c.env.ASSETS.fetch(c.req.raw)))

app.all('*', async (c) => withPreviewNoIndex(c.req.raw, withPageMeta(c.req.raw, await c.env.ASSETS.fetch(c.req.raw))))

export default app