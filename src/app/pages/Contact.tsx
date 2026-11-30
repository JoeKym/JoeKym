import { ArrowUpRight, CalendarClock, Mail, MessageCircle, Phone } from 'lucide-react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from '../components/motion'

const channels = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail, external: false },
  { label: 'WhatsApp', value: site.phone, href: site.whatsapp, icon: MessageCircle, external: true },
  { label: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}`, icon: Phone, external: false },
  { label: 'Book a call', value: 'calendly.com/joekymlabs', href: site.calendly, icon: CalendarClock, external: true },
]

const brief = [
  'What you are building, in one or two sentences.',
  'Who it is for and what it needs to do.',
  'What already exists, including a link if there is one.',
  'When it needs to ship, and any constraints you already know about.',
]

export function Contact() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8">
      <Lines as="h1" className="font-display text-balance text-[clamp(38px,5.8vw,80px)]" lines={['Tell me what', 'you’re building']} />

      <div className="mt-12 grid gap-12 border-t border-line pt-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="max-w-xl text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]">
              A website, a storefront, a full stack product, or help with something already live. Tell me the problem and the deadline; I will tell you what it takes.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-11 items-center gap-2 rounded-[13px] bg-fg px-4 text-[14px] font-medium text-bg transition-opacity duration-300 hover:opacity-90"
              >
                Email me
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
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <h2 className="text-[12px] text-faint">Direct lines</h2>
            <ul className="mt-3 border-t border-line">
              {channels.map(({ label, value, href, icon: Icon, external }) => (
                <li key={label} className="border-b border-line">
                  <a
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span className="flex items-center gap-3">
                      <Icon aria-hidden strokeWidth={1.75} className="size-4 shrink-0 text-faint transition-colors duration-300 group-hover:text-fg" />
                      <span className="text-[15px]">{label}</span>
                    </span>
                    <span className="flex min-w-0 items-center gap-2 text-[13px] text-muted">
                      <span className="truncate">{value}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-faint transition-colors duration-300 group-hover:text-fg" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex items-center gap-2 text-[12px] text-faint">
              <span className="round size-1.5 rounded-full bg-accent" />
              {site.location}, Kenya · open for freelance and studio work
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="rounded-card border border-line bg-surface/70 p-6 sm:p-8">
            <h2 className="font-display text-[24px]">A useful first message</h2>
            <p className="mt-2 text-[14px] text-muted">Short is fine. These four things save a round trip.</p>
            <ol className="mt-6 flex flex-col gap-4 border-t border-line pt-6">
              {brief.map((item, i) => (
                <li key={item} className="flex gap-4 text-[15px] text-fg/85">
                  <span className="w-5 shrink-0 pt-0.5 text-[12px] tabular-nums text-faint">0{i + 1}</span>
                  <span className="text-pretty leading-relaxed">{item}</span>
                </li>
              ))}
            </ol>

            <div id="support" className="mt-8 scroll-mt-24 border-t border-line pt-6">
              <h3 className="text-[15px] font-medium">Support for a live project</h3>
              <p className="mt-2 text-pretty text-[14px] leading-relaxed text-muted">
                If something I built for you is broken or needs a change, email the URL and what you expected to happen. WhatsApp is fine for a quick question; email is better for anything with screenshots or detail.
              </p>
              <a href={`mailto:${site.email}?subject=Support`} className="link-draw mt-4 inline-flex items-center gap-1 text-[14px] font-medium">
                Email support
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </article>
  )
}
