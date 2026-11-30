import { afterEach, expect, test } from 'bun:test'
import { canonicalFor, metaFor } from '../src/app/lib/seo'
import app from '../src/worker/index'

const routes = ['/api/contact']
const originalFetch = globalThis.fetch

function fakeRateLimitDb() {
  const counts = new Map<string, number>()
  return {
    prepare(sql: string) {
      if (sql.includes('CREATE TABLE')) return { run: async () => ({ success: true }) }
      if (sql.includes('DELETE FROM')) return { bind: () => ({ run: async () => ({ success: true }) }) }
      if (sql.includes('INSERT INTO contact_rate_limits')) {
        return {
          bind: (key: string) => ({
            first: async () => {
              const count = (counts.get(key) ?? 0) + 1
              counts.set(key, count)
              return { count }
            },
          }),
        }
      }
      throw new Error(`unexpected SQL: ${sql}`)
    },
  } as unknown as D1Database
}

afterEach(() => {
  globalThis.fetch = originalFetch
})

test('malformed public form input is rejected with JSON rather than a server error', async () => {
  for (const route of routes) {
    for (const body of ['null', '[]', '{}', '{', '{"email": {}}']) {
      const response = await app.request(`https://example.test${route}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      })
      expect(response.status).toBeGreaterThanOrEqual(400)
      expect(response.status).toBeLessThan(500)
      expect((await response.json()).error).toBeString()
    }
  }
})

test('oversized requests and unknown API routes never fall through to HTML', async () => {
  const oversized = await app.request(`https://example.test${routes[0]}`, {
    method: 'POST',
    body: 'x'.repeat(20_000),
  })
  expect(oversized.status).toBe(413)
  const missing = await app.request('https://example.test/api/missing')
  expect(missing.status).toBe(404)
  expect((await missing.json()).error).toBeString()
})

test('a valid brief is forwarded to EmailJS and acknowledged', async () => {
  let sent: { url: string; body: Record<string, unknown> } | undefined
  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    sent = { url: String(input), body: JSON.parse(String(init?.body)) }
    return new Response('OK', { status: 200 })
  }) as typeof fetch

  const response = await app.request(
    'https://example.test/api/contact',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Ada', email: 'ada@example.com', message: 'A storefront for a bakery.', website: '' }),
    },
    {
      EMAILJS_SERVICE_ID: 'service_abc',
      EMAILJS_TEMPLATE_ID: 'template_abc',
      EMAILJS_PUBLIC_KEY: 'public_abc',
      EMAILJS_PRIVATE_KEY: 'private_abc',
      DB: fakeRateLimitDb(),
    },
  )

  expect(response.status).toBe(200)
  expect(await response.json()).toEqual({ ok: true })
  expect(sent?.url).toBe('https://api.emailjs.com/api/v1.0/email/send')
  expect(sent?.body).toMatchObject({
    service_id: 'service_abc',
    template_id: 'template_abc',
    user_id: 'public_abc',
    accessToken: 'private_abc',
    template_params: {
      name: 'Ada',
      email: 'ada@example.com',
      reply_to: 'ada@example.com',
      message: 'A storefront for a bakery.',
      from_name: 'Ada',
      from_email: 'ada@example.com',
    },
  })

  const templateParams = (sent?.body as { template_params: Record<string, unknown> }).template_params
  expect(String(templateParams.time)).toMatch(/^\d{1,2} [A-Z][a-z]{2} \d{4}, \d{1,2}:\d{2}\s?(am|pm) EAT$/)
})

test('a filled honeypot is rejected before EmailJS is called', async () => {
  let providerCalled = false
  globalThis.fetch = (async () => {
    providerCalled = true
    return new Response('OK', { status: 200 })
  }) as typeof fetch

  const response = await app.request(
    'https://example.test/api/contact',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Ada',
        email: 'ada@example.com',
        message: 'A storefront.',
        website: 'https://spam.example',
      }),
    },
    {
      EMAILJS_SERVICE_ID: 'service_abc',
      EMAILJS_TEMPLATE_ID: 'template_abc',
      EMAILJS_PUBLIC_KEY: 'public_abc',
      DB: fakeRateLimitDb(),
    },
  )

  expect(response.status).toBe(400)
  expect(providerCalled).toBe(false)
  expect((await response.json()).error).toContain('mail.jkyme@gmail.com')
})

test('a configured provider failure is reported, not acknowledged', async () => {
  globalThis.fetch = (async () => new Response('The recipients address is corrupted', { status: 422 })) as typeof fetch

  const response = await app.request(
    'https://example.test/api/contact',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Ada', email: 'ada@example.com', message: 'A storefront.' }),
    },
    {
      EMAILJS_SERVICE_ID: 'service_abc',
      EMAILJS_TEMPLATE_ID: 'template_abc',
      EMAILJS_PUBLIC_KEY: 'public_abc',
      DB: fakeRateLimitDb(),
    },
  )

  expect(response.status).toBe(502)
  expect((await response.json()).error).toBeString()
})

test('one IP is limited before EmailJS is called again', async () => {
  let providerCalls = 0
  globalThis.fetch = (async () => {
    providerCalls += 1
    return new Response('OK', { status: 200 })
  }) as typeof fetch

  const env = {
    EMAILJS_SERVICE_ID: 'service_abc',
    EMAILJS_TEMPLATE_ID: 'template_abc',
    EMAILJS_PUBLIC_KEY: 'public_abc',
    DB: fakeRateLimitDb(),
  }
  const request = () =>
    app.request(
      'https://example.test/api/contact',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.7' },
        body: JSON.stringify({ name: 'Ada', email: 'ada@example.com', message: 'A storefront.' }),
      },
      env,
    )

  const responses = []
  for (let attempt = 0; attempt < 4; attempt += 1) responses.push(await request())

  expect(responses.slice(0, 3).map((response) => response.status)).toEqual([200, 200, 200])
  expect(responses[3].status).toBe(429)
  expect(Number(responses[3].headers.get('retry-after'))).toBeGreaterThan(0)
  expect((await responses[3].json()).error).toContain('mail.jkyme@gmail.com')
  expect(providerCalls).toBe(3)

  const otherIp = await app.request(
    'https://example.test/api/contact',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'CF-Connecting-IP': '198.51.100.8' },
      body: JSON.stringify({ name: 'Ada', email: 'ada@example.com', message: 'A storefront.' }),
    },
    env,
  )
  expect(otherIp.status).toBe(200)
  expect(providerCalls).toBe(4)
})

test('without EmailJS configuration the form gives the public fallback, not setup detail', async () => {
  const response = await app.request('https://example.test/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Ada', email: 'ada@example.com', message: 'A storefront.' }),
  })
  const message = (await response.json()).error

  expect(response.status).toBe(503)
  expect(message).toContain('Couldn\'t send your brief')
  expect(message).toContain('mail.jkyme@gmail.com')
  expect(message.toLowerCase()).not.toContain('configured')
})

test('static pages get their own metadata in the initial HTML', async () => {
  const shell = `<!doctype html><html><head><title>Home</title><meta name="description" content="Home"><link rel="canonical" href="https://example.test/"><meta property="og:title" content="Home"><meta property="og:description" content="Home"><meta property="og:type" content="website"><meta property="og:url" content="https://example.test/"><meta name="twitter:title" content="Home"><meta name="twitter:description" content="Home"></head><body><div id="root"></div></body></html>`

  for (const pathname of ['/contact', '/support', '/privacy', '/terms']) {
    const env = {
      ASSETS: {
        fetch: async () => new Response(shell, { headers: { 'content-type': 'text/html; charset=utf-8' } }),
      },
    }
    const response = await app.request(`https://example.test${pathname}`, {}, env as never)
    const html = await response.text()
    const { title, description } = metaFor(pathname)
    const canonical = canonicalFor(pathname)

    expect(response.status).toBe(200)
    expect(html).toContain(`<title>${title}</title>`)
    expect(html).toContain(`name="description" content="${description}"`)
    expect(html).toContain(`rel="canonical" href="${canonical}"`)
    expect(html).toContain(`property="og:title" content="${title}"`)
    expect(html).toContain(`property="og:description" content="${description}"`)
    expect(html).toContain(`property="og:url" content="${canonical}"`)
    expect(html).toContain(`name="twitter:title" content="${title}"`)
    expect(html).toContain(`name="twitter:description" content="${description}"`)
    expect(html).toContain('<div id="root"></div>')
  }
})

test('only the preview host is marked non-indexable', async () => {
  const shell = `<!doctype html><html><head><title>Home</title><meta name="robots" content="index,follow"><link rel="canonical" href="https://example.test/"></head><body><div id="root"></div></body></html>`
  const env = {
    ASSETS: {
      fetch: async () => new Response(shell, { headers: { 'content-type': 'text/html; charset=utf-8' } }),
    },
  }

  const preview = await app.request('https://joe-kym-portfolio-ejvsfb-preview.freebuff.site/', {}, env as never)
  const previewHtml = await preview.text()
  expect(preview.headers.get('x-robots-tag')).toBe('noindex, nofollow')
  expect(previewHtml).toContain('name="robots" content="noindex, nofollow"')
  expect(previewHtml).not.toContain('content="index,follow"')

  const production = await app.request('https://joe-kym-portfolio-ejvsfb.freebuff.site/', {}, env as never)
  const productionHtml = await production.text()
  expect(production.headers.get('x-robots-tag')).toBeNull()
  expect(productionHtml).toContain('name="robots" content="index,follow"')
})

test('the preview serves a disallow-all robots file while production serves the static one', async () => {
  const env = {
    ASSETS: {
      fetch: async () => new Response('User-agent: *\nAllow: /\nSitemap: https://example.test/sitemap.xml\n', {
        headers: { 'content-type': 'text/plain; charset=utf-8' },
      }),
    },
  }

  const preview = await app.request('https://joe-kym-portfolio-ejvsfb-preview.freebuff.site/robots.txt', {}, env as never)
  expect(preview.headers.get('x-robots-tag')).toBe('noindex, nofollow')
  expect(await preview.text()).toBe('User-agent: *\nDisallow: /\n')

  const production = await app.request('https://joe-kym-portfolio-ejvsfb.freebuff.site/robots.txt', {}, env as never)
  expect(production.headers.get('x-robots-tag')).toBeNull()
  expect(await production.text()).toContain('Allow: /')
})
