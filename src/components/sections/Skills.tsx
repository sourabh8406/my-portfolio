import {
  Binary,
  Brain,
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { portfolio } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FadeIn, Section } from '@/components/ui/FadeIn'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

const ICONS = {
  languages: Code2,
  backend: Server,
  frontend: Layers,
  databases: Database,
  ai: Brain,
  devops: Cloud,
  cs: Binary,
} as const

// Color themes per group
const THEMES: Record<string, { icon: string; border: string; dot: string }> = {
  languages: { icon: 'text-blue-400', border: 'hover:border-blue-500/30', dot: 'bg-blue-400/80' },
  backend:   { icon: 'text-violet-400', border: 'hover:border-violet-500/30', dot: 'bg-violet-400/80' },
  frontend:  { icon: 'text-cyan-400', border: 'hover:border-cyan-500/30', dot: 'bg-cyan-400/80' },
  databases: { icon: 'text-emerald-400', border: 'hover:border-emerald-500/30', dot: 'bg-emerald-400/80' },
  ai:        { icon: 'text-pink-400', border: 'hover:border-pink-500/30', dot: 'bg-pink-400/80' },
  devops:    { icon: 'text-amber-400', border: 'hover:border-amber-500/30', dot: 'bg-amber-400/80' },
  cs:        { icon: 'text-indigo-400', border: 'hover:border-indigo-500/30', dot: 'bg-indigo-400/80' },
}

const DEFAULT_THEME = { icon: 'text-accent', border: 'hover:border-accent/30', dot: 'bg-accent/80' }

function SkillCard({
  group,
  index,
}: {
  group: (typeof portfolio.skillGroups)[number]
  index: number
}) {
  const reduced = usePrefersReducedMotion()
  const Icon = ICONS[group.id as keyof typeof ICONS] ?? Code2
  const theme = THEMES[group.id] ?? DEFAULT_THEME

  const card = (
    <article
      className={`group h-full rounded-2xl border border-line bg-elevated/50 p-5 transition duration-200 hover:-translate-y-0.5 ${theme.border}`}
    >
      {/* header */}
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/5 ${theme.icon} ring-1 ring-white/8`}
        >
          <Icon size={18} />
        </span>
        <h3 className="font-display text-sm font-semibold leading-snug">{group.title}</h3>
      </div>

      {/* skill pills */}
      <ul className="flex flex-wrap gap-1.5" aria-label={`${group.title} skills`}>
        {group.items.map((item, i) => (
          <li key={item}>
            {!reduced ? (
              <motion.span
                className={`inline-flex items-center gap-1 rounded-full border border-line bg-bg/40 px-2.5 py-1 text-xs text-muted transition duration-150 hover:border-white/20 hover:text-ink`}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: index * 0.04 + i * 0.025 }}
              >
                <span className={`size-1.5 rounded-full ${theme.dot}`} aria-hidden="true" />
                {item}
              </motion.span>
            ) : (
              <span
                className="inline-flex items-center gap-1 rounded-full border border-line bg-bg/40 px-2.5 py-1 text-xs text-muted"
              >
                <span className={`size-1.5 rounded-full ${theme.dot}`} aria-hidden="true" />
                {item}
              </span>
            )}
          </li>
        ))}
      </ul>

      {/* count indicator */}
      <p className="mt-3 text-right text-[10px] text-faint">
        {group.items.length} technologies
      </p>
    </article>
  )

  return <FadeIn key={group.id} delay={index * 0.05}>{card}</FadeIn>
}

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-heading" className="bg-bg-soft/40">
      <SectionHeading
        id="skills-heading"
        eyebrow="Skills"
        title="A stack I can actually ship with"
        description="Grouped by how I use them — not misleading percentages."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {portfolio.skillGroups.map((group, index) => (
          <SkillCard key={group.id} group={group} index={index} />
        ))}
      </div>
    </Section>
  )
}
