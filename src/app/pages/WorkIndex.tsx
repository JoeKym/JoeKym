import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { moreWork, projects } from '../../data/site'
import { Lines, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'

export function WorkIndex() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <Lines as="h1" className="font-display text-[clamp(38px,5.8vw,80px)]" lines={['All work']} />
        <Reveal delay={0.15} className="max-w-md text-pretty text-[15px] leading-relaxed text-muted lg:pb-2">
          Case studies for every project with a write-up, plus the rest of the live sites in one index.
        </Reveal>
      </div>

      <section className="mt-12 border-t border-line pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[24px] sm:text-[30px]">Case studies</h2>
          <p className="text-[12px] tabular-nums text-faint">{projects.length} projects</p>
        </div>
        <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {projects.map((project, i) => (
            <WorkCard key={project.slug} project={project} index={i} compact />
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-line pt-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-[24px] sm:text-[30px]">More live sites</h2>
          <p className="text-[12px] tabular-nums text-faint">{moreWork.length} projects</p>
        </div>
        <p className="mt-2 max-w-xl text-[14px] text-muted">Live and linked, without a case study page.</p>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
          {moreWork.map((item, i) => (
            <li key={item.href} className="border-b border-line">
              <a href={item.href} className="group flex items-center justify-between gap-4 py-3">
                <span className="flex items-baseline gap-4">
                  <span className="w-6 shrink-0 text-[11px] tabular-nums text-faint">0{i + 1}</span>
                  <span className="text-[15px] font-medium transition-colors duration-300 group-hover:text-accent">{item.name}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="hidden text-[11px] text-faint sm:inline">{item.host}</span>
                  <ArrowUpRight className="size-3.5 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-fg" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
        <p className="max-w-md text-[15px] text-muted">Have something that belongs on this page?</p>
        <Link to="/contact" className="inline-flex h-11 items-center gap-2 rounded-[13px] bg-fg px-4 text-[14px] font-medium text-bg transition-opacity duration-300 hover:opacity-90">
          Start a project
          <ArrowUpRight className="size-4" />
        </Link>
      </div>
    </article>
  )
}
