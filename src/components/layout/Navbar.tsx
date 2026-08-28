import { useEffect, useState } from 'react'
import { Menu, X, FileDown } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
] as const

// IDs in page order (used for scroll-spy)
const SECTION_IDS = NAV_LINKS.map((l) => l.href.slice(1))

function useScrollSpy() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const handler = () => {
      // Walk from bottom to top — first section whose top is above the fold wins
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i])
        if (el && el.getBoundingClientRect().top <= 96) {
          setActive(SECTION_IDS[i])
          return
        }
      }
      setActive('home')
    }

    handler()
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return active
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition duration-300',
        scrolled || open ? 'glass-nav border-b border-line' : 'bg-transparent',
      )}
    >
      {/* skip to content */}
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-elevated focus:px-3 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <nav
        className="container-page flex h-16 items-center justify-between"
        aria-label="Primary navigation"
      >
        {/* logo */}
        <a
          href="#home"
          className="group flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-ink"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 text-xs font-bold text-white shadow-[0_0_12px_rgb(99_102_241/0.35)] transition group-hover:shadow-[0_0_18px_rgb(99_102_241/0.55)]">
            {portfolio.shortName}
          </span>
          <span className="hidden sm:inline">{portfolio.name}</span>
        </a>

        {/* desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex" role="list">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1)
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm transition duration-200',
                    isActive ? 'text-ink' : 'text-muted hover:text-ink',
                  )}
                >
                  {/* active underline indicator */}
                  {isActive && (
                    <span
                      className="absolute inset-x-3 bottom-1 h-px rounded-full bg-gradient-to-r from-blue-400 to-violet-400"
                      aria-hidden="true"
                    />
                  )}
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* desktop resume CTA */}
        <div className="hidden lg:block">
          <Button
            href={portfolio.resumePath}
            download="Sourabh-Manjhi-Resume.pdf"
            variant="secondary"
          >
            <FileDown size={15} />
            Resume
          </Button>
        </div>

        {/* mobile hamburger */}
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line text-muted transition hover:text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* mobile drawer */}
      {open && (
        <div id="mobile-menu" className="border-t border-line lg:hidden" role="dialog" aria-modal="true">
          <ul className="container-page flex flex-col gap-0.5 py-4" role="list">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      'flex items-center gap-2 rounded-xl px-4 py-3 text-base transition',
                      isActive
                        ? 'bg-white/5 font-medium text-ink'
                        : 'text-muted hover:bg-white/5 hover:text-ink',
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {isActive && (
                      <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                    )}
                    {link.label}
                  </a>
                </li>
              )
            })}
            <li className="pt-2">
              <Button
                href={portfolio.resumePath}
                download="Resume.pdf"
                variant="primary"
                className="w-full"
              >
                <FileDown size={15} />
                Resume
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
