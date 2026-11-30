import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { archiveProjects, featuredProjects, moreWork, principles, services, site } from '../../data/site'
import { Lines, Magnetic, Parallax, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

const moreWorkRows = [
  ...archiveProjects.map((project) => ({ key: project.slug, name: project.title, meta: 'Case study', href: `/work/${project.slug}`, internal: true })),
  ...moreWork.map((item) => ({ key: item.href, name: item.name, meta: item.host, href: item.href, internal: false })),
]

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[86svh] flex-col overflow-hidden">
        <HeroField />
        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-5 pb-8 pt-24 sm:px-8 sm:pb-12 sm:pt-28">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease }}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <p className="inline-flex items-center gap-2 rounded-full border border-line-strong/70 bg-bg/55 px-3 py-1.5 text-[12px] text-fg/80 backdrop-blur-sm sm:text-[13px]">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent/70" />
                <span className="round relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Open for freelance and studio work
            </p>
            <p className="hidden text-[12px] text-muted sm:block">Nairobi, Kenya · available worldwide</p>
          </motion.div>

          <div className="flex flex-1 flex-col justify-center py-8 sm:py-12">
            <h1 className="font-display text-[clamp(48px,8vw,116px)]">
              {site.name.split(' ').map((word, i) => (
                <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                  <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}>
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease }}
              className="mt-4 max-w-2xl text-pretty font-display text-[18px] leading-[1.2] text-fg/70 sm:text-[clamp(20px,1.8vw,26px)]"
            >
              Full stack developer and creative technologist.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="grid gap-8 border-t border-fg/15 pt-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16"
          >
            <div>
              <p className="max-w-md text-pretty text-[15px] leading-relaxed text-muted sm:text-[16px]">{site.intro}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex h-11 items-center gap-2 rounded-[13px] bg-fg px-4 text-[14px] font-medium text-bg transition-opacity duration-300 hover:opacity-90"
                >
                  See selected work
                  <ArrowDown className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5" />
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex h-11 items-center gap-2 rounded-[13px] border border-line-strong px-4 text-[14px] font-medium transition-colors duration-300 hover:border-fg"
                >
                  Start a project
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
            </div>
            <dl className="grid grid-cols-3 gap-4">
              {[
                ['13+', 'live projects'],
                ['3+', 'years building'],
                ['5+', 'client deliverables'],
              ].map(([value, label]) => (
                <div key={label} className="border-t border-fg/15 pt-3">
                  <dt className="text-[12px] leading-snug text-muted">{label}</dt>
                  <dd className="mt-1 font-display text-[26px] leading-none sm:text-[30px]">{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-4" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-8 whitespace-nowrap text-[19px] text-fg/70 sm:text-[25px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-10">
              {item}
              <span className="round size-2 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>

      {/* Work */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="flex items-end justify-between">
          <Lines as="h2" className="font-display text-[32px] sm:text-[46px]" lines={['Selected work']} />
          <Reveal className="hidden sm:block">
            <Link to="/work" className="link-draw inline-flex items-center gap-1 text-[14px] text-muted transition-colors duration-300 hover:text-fg">
              All work
              <ArrowUpRight className="size-3.5" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:gap-x-8 lg:gap-y-14">
          {featuredProjects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-display text-[20px]">More work</h3>
            <p className="text-[12px] text-faint">Case studies and live sites</p>
          </div>
          <ul className="mt-4 grid gap-x-10 sm:grid-cols-2">
            {moreWorkRows.map((item, i) => {
              const content = (
                <>
                  <span className="flex items-baseline gap-4">
                    <span className="w-6 shrink-0 text-[11px] tabular-nums text-faint">0{i + 1}</span>
                    <span className="text-[15px] font-medium transition-colors duration-300 group-hover:text-accent">{item.name}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-3">
                    <span className="hidden text-[11px] text-faint sm:inline">{item.meta}</span>
                    {item.internal ? (
                      <ArrowRight className="size-3.5 text-muted transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-fg" />
                    ) : (
                      <ArrowUpRight className="size-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-fg" />
                    )}
                  </span>
                </>
              )
              return (
                <li key={item.key} className="border-b border-line">
                  {item.internal ? (
                    <Link to={item.href} className="group flex items-center justify-between gap-4 py-3">
                      {content}
                    </Link>
                  ) : (
                    <a href={item.href} className="group flex items-center justify-between gap-4 py-3">
                      {content}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Parallax src="/images/founder.webp" alt={site.name} className="aspect-[3/4] max-w-[460px] rounded-image" strength={6} />
          </Reveal>
          <div className="flex flex-col justify-center">
            <Lines
              as="h2"
              className="font-display text-balance text-[30px] sm:text-[40px] lg:text-[48px]"
              lines={['Design that reads,', 'code that', 'holds it up']}
            />
            <Reveal delay={0.2} className="mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-muted">
              <p>
                Most of my work starts as a blank file and ends as something people use: a storefront in Nairobi, a wiki for a novel I love, a tracker for a market that never closes. I studied IT, taught myself the rest, and founded JoeKym Labs to keep doing both halves of the job.
              </p>
              <p className="mt-4">I work independently, usually on one or two projects at a time, from {site.location}, and ship to Cloudflare Pages, Render and Vercel.</p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="link-draw inline-flex items-center gap-1.5 text-[15px] font-medium">
                More about me
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <Lines as="h2" className="font-display text-[30px] sm:text-[42px]" lines={['What I do']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Four things, done properly. Most projects are two of them.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 sm:px-8 sm:pt-28">
        <Principles />
      </section>
    </>
  )
}

// Slow light fields behind the hero: a lime wash, warm amber and a green
// undertone drifting over the dark canvas, fading out before the intro. The
// grain keeps it from reading as a flat gradient.
function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_60%,transparent_96%)]">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, ease }} className="absolute inset-0">
        <div className="round absolute -top-[25%] right-[-12%] h-[95%] w-[70%] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgb(217_255_87/0.26),transparent)] blur-3xl" />
        <div className="round absolute -top-[10%] left-[-12%] h-[80%] w-[62%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(255_138_61/0.18),transparent)] blur-3xl" />
        <div className="round absolute top-[22%] left-[32%] h-[70%] w-[56%] animate-drift-c rounded-full bg-[radial-gradient(closest-side,rgb(96_214_128/0.14),transparent)] blur-3xl" />
        <div className="round absolute top-[45%] right-[12%] h-[50%] w-[40%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(241_238_228/0.08),transparent)] blur-3xl" />
      </motion.div>
      <div className="grain absolute inset-0" />
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="border-b border-line">
            <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)} className="group flex w-full items-center gap-6 py-6 text-left">
              <span className="w-10 shrink-0 text-[14px] tabular-nums text-faint">0{i + 1}</span>
              <span className={cx('font-display flex-1 text-[25px] transition-colors sm:text-[32px]', isOpen ? 'text-fg' : 'text-fg/60 group-hover:text-fg')}>{s.title}</span>
              <span className={cx('grid size-10 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-colors duration-300', isOpen && 'border-fg bg-fg text-bg')}>
                <Plus className={cx('size-4 transition-transform duration-500', isOpen && 'rotate-45')} />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="max-w-xl pb-7 pl-16 text-pretty text-[15px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function Principles() {
  const [index, setIndex] = useState(0)
  const t = principles[index]
  return (
    <div className="rounded-[28px] bg-accent px-6 py-10 text-[#12130f] sm:px-12 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.blockquote key={index} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.4, ease }}>
            <p className="font-display text-balance text-[22px] leading-[1.2] sm:text-[30px]">“{t.quote}”</p>
            <footer className="mt-6 text-[13px] text-[#12130f]/65">
              <span className="text-[#12130f]">{t.label}</span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
        <div className="mt-8 flex items-center gap-2">
          {principles.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Principle ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cx('h-1.5 rounded-[3px] transition-all duration-500', i === index ? 'w-8 bg-[#12130f]' : 'w-3 bg-[#12130f]/25 hover:bg-[#12130f]/45')}
            />
          ))}
          <Magnetic className="ml-auto">
            <button type="button" onClick={() => setIndex((index + 1) % principles.length)} className="grid size-10 place-items-center rounded-[12px] border border-[#12130f]/25 transition-colors hover:bg-[#12130f] hover:text-accent" aria-label="Next">
              <ArrowUpRight className="size-4 rotate-45" />
            </button>
          </Magnetic>
        </div>
      </div>
    </div>
  )
}
