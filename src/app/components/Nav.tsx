import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const
const links = [
  { to: '/work', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timezone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const time = useLocalTime()
  const location = useLocation()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      setHidden(!open && y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  const link = (to: string, label: string) => {
    const active =
      to === '/work'
        ? location.pathname.startsWith('/work')
        : to === '/contact'
          ? location.pathname === '/contact' || location.pathname === '/support'
          : location.pathname === to
    return (
      <Link
        key={to}
        to={to}
        className={cx(
          'rounded-[10px] px-3 py-2 text-[14px] transition-colors duration-300',
          active ? 'bg-surface-2/80 text-fg' : 'text-muted hover:bg-surface-2/60 hover:text-fg',
        )}
      >
        {label}
      </Link>
    )
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className={cx('relative z-50 mx-auto max-w-[1400px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', hidden && '-translate-y-[140%]')}>
        <div
          className={cx(
            'flex h-14 items-center justify-between gap-4 rounded-[18px] border px-2.5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-16 sm:px-3',
            scrolled || open
              ? 'border-line-strong/70 bg-bg/80 shadow-[0_18px_50px_-32px_rgba(20,19,17,0.55)] backdrop-blur-xl'
              : 'border-line/60 bg-bg/45 backdrop-blur-md',
          )}
        >
          <Link to="/" aria-label={`${site.name}, home`} className="flex items-center gap-2.5 rounded-[12px] px-1 py-1">
            <span className="grid size-9 place-items-center rounded-[11px] bg-fg font-display text-[15px] text-bg">JK</span>
            <span className="flex flex-col leading-none">
              <span className="text-[15px] font-medium">{site.name}</span>
              <span className="mt-1 text-[11px] text-muted">Full stack developer</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {links.map((item) => link(item.to, item.label))}
            <span aria-hidden className="mx-2 h-4 w-px bg-line" />
            <span className="flex items-center gap-1.5 px-1 text-[12px] tabular-nums text-faint">
              <span className="round size-1.5 rounded-full bg-accent/80" />
              {site.location} {time}
            </span>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${site.email}`}
              className="hidden h-9 items-center gap-1.5 rounded-[11px] bg-fg px-3.5 text-[13px] font-medium text-bg transition-opacity duration-300 hover:opacity-90 sm:inline-flex"
            >
              Let&rsquo;s talk
              <ArrowUpRight className="size-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-[12px] border border-line-strong/80 transition-colors duration-300 hover:bg-surface-2 md:hidden"
            >
              <span aria-hidden className="relative block h-3 w-4">
                <span className={cx('absolute left-0 top-0 h-[1.5px] w-full rounded-full bg-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', open && 'translate-y-[5.5px] rotate-45')} />
                <span className={cx('absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-fg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', open && '-translate-y-[5.5px] -rotate-45')} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <button type="button" tabIndex={-1} aria-hidden onClick={() => setOpen(false)} className="absolute inset-0 bg-bg/95 backdrop-blur-xl" />
            <nav aria-label="Mobile" className="relative flex h-full flex-col justify-between px-6 pb-10 pt-28">
              <ul className="flex flex-col border-t border-line">
                {links.map((item, index) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 + index * 0.06, ease }}
                    className="border-b border-line"
                  >
                    <Link to={item.to} className="flex items-baseline justify-between py-5 font-display text-[36px] text-fg">
                      {item.label}
                      <span className="text-[12px] tabular-nums text-faint">0{index + 1}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.28, ease }}>
                <a href={`mailto:${site.email}`} className="link-draw inline-flex items-center gap-1 text-[15px] font-medium">
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-muted">
                  {site.socials.map((social) => (
                    <li key={social.label}>
                      <a href={social.href} className="link-draw hover:text-fg">
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 flex items-center gap-2 text-[12px] text-faint">
                  <span className="round size-1.5 rounded-full bg-accent/80" />
                  {site.location} {time} · open for work
                </p>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
