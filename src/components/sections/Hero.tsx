import { useEffect, useRef, useState } from 'react'
import { ArrowRight, FileDown, Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons'
import { motion } from 'framer-motion'
import { portfolio } from '@/data/portfolio'
import { Button } from '@/components/ui/Button'
import { HeroVisual } from '@/components/visuals/HeroVisual'
import { FadeIn } from '@/components/ui/FadeIn'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

// ── Typewriter hook ──────────────────────────────────────────────────────────
function useTypewriter(words: readonly string[], speed = 68, pause = 1800) {
  const reduced = usePrefersReducedMotion()
  const [display, setDisplay] = useState(reduced ? words[0] : '')
  const [wordIndex, setWordIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const raf = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (reduced) {
      setDisplay(words[0])
      return
    }

    const current = words[wordIndex]

    const tick = () => {
      if (!deleting) {
        if (charIndex < current.length) {
          setDisplay(current.slice(0, charIndex + 1))
          setCharIndex((c) => c + 1)
          raf.current = setTimeout(tick, speed)
        } else {
          raf.current = setTimeout(() => setDeleting(true), pause)
        }
      } else {
        if (charIndex > 0) {
          setDisplay(current.slice(0, charIndex - 1))
          setCharIndex((c) => c - 1)
          raf.current = setTimeout(tick, speed / 2)
        } else {
          setDeleting(false)
          setWordIndex((i) => (i + 1) % words.length)
          raf.current = setTimeout(tick, 200)
        }
      }
    }

    raf.current = setTimeout(tick, speed)
    return () => {
      if (raf.current) clearTimeout(raf.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [charIndex, deleting, wordIndex, reduced])

  return display
}

// ── Social icon row ──────────────────────────────────────────────────────────
const socials = [
  { label: 'GitHub', href: portfolio.social.github, icon: GithubIcon },
  { label: 'LinkedIn', href: portfolio.social.linkedin, icon: LinkedinIcon },
  { label: 'Email', href: portfolio.social.email, icon: Mail },
] as const

export function Hero() {
  const typed = useTypewriter(portfolio.heroFocus)

  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      {/* subtle grid */}
      <div className="pointer-events-none absolute inset-0 grid-fade opacity-50" />

      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        {/* ── Left column ── */}
        <FadeIn>
          {/* availability badge */}
          <motion.p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/8 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <span
              className="size-1.5 rounded-full bg-emerald-400"
              style={{ boxShadow: '0 0 6px 2px rgb(52 211 153 / 0.6)' }}
              aria-hidden="true"
            />
            {portfolio.availability}
          </motion.p>

          {/* name */}
          <p className="mb-2 text-sm font-medium text-muted">{portfolio.name}</p>

          {/* headline */}
          <h1 className="font-display max-w-xl text-4xl leading-[1.12] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.25rem]">
            Building Scalable Software &{' '}
            <span className="bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent">
              Intelligent AI
            </span>{' '}
            Solutions.
          </h1>

          {/* typewriter focus area */}
          <p className="mt-5 flex items-baseline gap-2 text-sm text-muted sm:text-base">
            <span className="text-faint">Currently focused on</span>
            <span className="font-mono font-medium text-accent">
              {typed}
              <span
                className="ml-px inline-block h-[1em] w-px translate-y-px bg-accent align-middle"
                aria-hidden="true"
                style={{ animation: 'blink 1.1s step-end infinite' }}
              />
            </span>
          </p>

          {/* intro */}
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
            {portfolio.intro}
          </p>

          {/* primary CTAs */}
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#projects">
              Explore Projects
              <ArrowRight size={15} />
            </Button>
            <Button
              href={portfolio.resumePath}
              download="Sourabh-Manjhi-Resume.pdf"
              variant="secondary"
            >
              <FileDown size={15} />
              Download Resume
            </Button>
            <Button href="#contact" variant="outline">
              Contact Me
            </Button>
          </div>

          {/* social icon row */}
          <div className="mt-7 flex items-center gap-2">
            <span className="text-xs text-faint">Find me on</span>
            <ul className="flex items-center gap-1.5">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                    aria-label={label}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-line text-muted transition duration-200 hover:border-accent/50 hover:text-ink hover:bg-white/5"
                  >
                    <Icon size={16} strokeWidth={1.75} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        {/* ── Right column: visual ── */}
        <FadeIn delay={0.12} className="hidden sm:block">
          <HeroVisual />
        </FadeIn>
      </div>

      {/* blink keyframe injected once */}
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </section>
  )
}
