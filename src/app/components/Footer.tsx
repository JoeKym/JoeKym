import { ArrowUp, ArrowUpRight, CalendarClock, Mail, Phone } from 'lucide-react'

const socialIcons: Record<string, string> = {
  GitHub:
    'M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A10.52 10.52 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z',
  X: 'M18.9 2H22l-7.6 8.7L23.4 22h-7.1l-5.5-7.2L4.5 22H1.4l8.1-9.3L1 2h7.3l5 6.6L18.9 2zm-1.2 18h2L6.4 4H4.2l13.5 16z',
  LinkedIn:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.02-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4V9z',
  TikTok:
    'M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
}
const whatsappIcon =
  'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { footerMoreWork, site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' })
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) })
      const body = await response.json() as { error?: string }
      if (!response.ok) throw new Error(body.error ?? 'Could not submit. Try again.')
      setState('done')
    } catch (error) {
      setState('error')
      setError(error instanceof Error ? error.message : 'Could not submit. Try again.')
    }
  }

  const field = 'h-12 w-full rounded-control border border-line-strong bg-bg px-4 text-[14px] placeholder:text-faint transition-colors focus:border-fg focus:outline-none'
  const footerLink = 'link-draw text-[14px] text-muted transition-colors duration-300 hover:text-fg'
  const footerProjectLink = 'link-draw text-[13px] text-muted transition-colors duration-300 hover:text-fg'

  return (
    <footer id="contact" className="mt-32 overflow-hidden border-t border-line sm:mt-44">
      <div className="mx-auto max-w-[1400px] px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
        <Reveal className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-6">
          <p className="inline-flex items-center gap-2 text-[12px] text-muted">
            <span className="round size-1.5 rounded-full bg-accent" />
            {site.available ? 'Open for freelance and studio work' : 'Fully booked at the moment'}
          </p>
          <p className="text-[12px] tabular-nums text-faint">
            {site.location}, Kenya · {time}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(34px,4.4vw,60px)]" lines={['Let’s make', <>something <span className="text-accent">good</span></>]} />
            <Reveal delay={0.1} className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-muted">
              <p>Tell me what you are building, who it is for, and when it needs to ship. I work on websites, storefronts and full stack products.</p>
            </Reveal>
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-3">
              <Magnetic>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-[13px] bg-fg px-4 text-[14px] font-medium text-bg transition-opacity duration-300 hover:opacity-90"
                >
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <a
                href={site.calendly}
                className="inline-flex h-11 items-center gap-2 rounded-[13px] border border-line-strong px-4 text-[14px] font-medium transition-colors duration-300 hover:border-fg"
              >
                Book a call
                <ArrowUpRight className="size-4" />
              </a>
              <a href={site.whatsapp} className={footerLink}>
                WhatsApp
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="rounded-card border border-line bg-surface/70 p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[13px] font-medium">Project brief</p>
                <span className="rounded-full border border-line-strong/70 px-2 py-0.5 text-[11px] text-faint">Email enquiry</span>
              </div>

              {state === 'done' ? (
                <div className="flex min-h-[280px] flex-col justify-center">
                  <p className="font-display text-[32px]">Thank you</p>
                  <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-muted">Your brief is on its way to my inbox. I will reply to the email you left.</p>
                  <a href={`mailto:${site.email}`} className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium">
                    {site.email}
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              ) : (
                <form onSubmit={submit} className="relative mt-5 flex flex-col gap-3">
                  <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-0 w-0 overflow-hidden">
                    <label htmlFor="brief-website">Website</label>
                    <input
                      id="brief-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm({ ...form, website: e.target.value })}
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input required placeholder="Your name" aria-label="Your name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                    <input required type="email" placeholder="Email" aria-label="Email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <textarea
                    required
                    placeholder="What are you building?"
                    aria-label="What are you building"
                    className={`${field} h-auto min-h-[132px] resize-none py-3`}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  <button type="submit" disabled={state === 'sending'} className="h-12 rounded-control bg-fg text-[14px] font-medium text-bg transition-opacity duration-300 hover:opacity-90 disabled:opacity-50">
                    {state === 'sending' ? 'Sending' : 'Send the brief'}
                  </button>
                  <p className="text-[12px] leading-relaxed text-faint">
                    Sends your name, email and message to {site.email} through EmailJS. The site keeps no copy.{' '}
                    <Link to="/privacy" className="link-draw text-muted transition-colors hover:text-fg">Privacy</Link>
                  </p>
                  {state === 'error' && <p className="text-[13px] text-accent">{error}</p>}
                </form>
              )}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_0.8fr]">
          <div>
            <p className="font-display text-[24px]">{site.studioName}</p>
            <p className="mt-3 max-w-xs text-[14px] leading-relaxed text-muted">Independent digital product studio in Nairobi, building websites, storefronts and full stack products.</p>
            <a href={site.studio} className="link-draw mt-4 inline-flex items-center gap-1 text-[14px] font-medium">
              Visit the studio
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <nav aria-label="Footer pages">
            <p className="text-[12px] text-faint">Pages</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><Link to="/work" className={footerLink}>Work</Link></li>
              <li><Link to="/about" className={footerLink}>About</Link></li>
              <li><Link to="/contact" className={footerLink}>Contact</Link></li>
              <li><Link to="/contact#support" className={footerLink}>Support</Link></li>
            </ul>
          </nav>

          <div>
            <p className="text-[12px] text-faint">Elsewhere</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    aria-label={social.label}
                    title={social.label}
                    className="grid size-10 place-items-center rounded-[12px] border border-line text-muted transition-colors duration-300 hover:border-line-strong hover:bg-surface-2 hover:text-fg"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="size-[18px] fill-current">
                      <path d={socialIcons[social.label]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[12px] text-faint">Reach me</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li>
                <a href={`mailto:${site.email}`} className={`${footerLink} group inline-flex items-center gap-2.5`}>
                  <Mail aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-muted transition-colors duration-300 group-hover:text-fg" />
                  Email
                </a>
              </li>
              <li>
                <a href={site.whatsapp} className={`${footerLink} group inline-flex items-center gap-2.5`}>
                  <svg aria-hidden viewBox="0 0 24 24" className="size-4 shrink-0 fill-current text-muted transition-colors duration-300 group-hover:text-fg">
                    <path d={whatsappIcon} />
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className={`${footerLink} group inline-flex items-center gap-2.5`}>
                  <Phone aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-muted transition-colors duration-300 group-hover:text-fg" />
                  {site.phone}
                </a>
              </li>
              <li>
                <a href={site.calendly} className={`${footerLink} group inline-flex items-center gap-2.5`}>
                  <CalendarClock aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-muted transition-colors duration-300 group-hover:text-fg" />
                  Calendly
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[12px] text-faint">Legal</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              <li><Link to="/privacy" className={footerLink}>Privacy</Link></li>
              <li><Link to="/terms" className={footerLink}>Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-3 border-t border-line pt-6">
          <p className="text-[12px] text-faint">More live work</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footerMoreWork.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={footerProjectLink}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p aria-hidden className="pointer-events-none mt-10 select-none whitespace-nowrap font-display text-[clamp(52px,9vw,120px)] leading-[0.8] tracking-[-0.05em] text-fg/[0.06]">
          {site.name}
        </p>

        <div className="mt-6 flex flex-col gap-4 border-t border-line pt-6 text-[12px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Built in Nairobi.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="link-draw inline-flex items-center gap-1 text-fg"
            >
              Back to top
              <ArrowUp className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
