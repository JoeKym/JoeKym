import { ArrowUpRight } from 'lucide-react'

import { experience, site } from '../../data/site'
import { Lines, Parallax, Reveal } from '../components/motion'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8">
      <Lines as="h1" className="font-display text-balance text-[clamp(36px,5.2vw,72px)]" lines={['Developer, designer,', 'studio of one']} />
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <Parallax src="/images/founder.webp" alt={site.name} className="aspect-[3/4] max-w-[380px] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <div>
          <Reveal className="text-pretty text-[17px] leading-relaxed sm:text-[20px]">
            <p>
              I started out building single-file HTML pages for friends, ended up running a studio, and spent the years between learning that design and engineering are the same job: deciding what matters and making it work.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-6 flex flex-col gap-5 text-[16px] leading-relaxed text-muted">
            <p>
              I have worked freelance, shipped client storefronts, and for the last three years have run JoeKym Labs, an independent studio in Nairobi. The common thread is projects where design and build are not separate phases, and where somebody has to care about both.
            </p>
            <p>
              I like short feedback loops, real content, and launching before everything is perfect. I dislike decks about decks. Away from the screen I am usually reading a web novel, tracking a market, or rebuilding a page that already worked.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-12">
            <h2 className="text-[14px] text-muted">Experience</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 sm:grid-cols-[160px_1fr]">
                  <span className="text-[14px] tabular-nums text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-pretty text-[14px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-12 grid grid-cols-3 gap-6">
            {[
              ['13+', 'live projects'],
              ['3+', 'years building'],
              ['5+', 'client deliverables'],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-[40px] leading-none sm:text-[52px]">{value}</p>
                <p className="mt-2 text-pretty text-[14px] text-muted">{label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </article>
  )
}
