import { GraduationCap, Briefcase } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FadeIn, Section } from '@/components/ui/FadeIn'

type TimelineItem = {
  kind: 'education' | 'experience'
  id: string
  title: string
  org: string
  meta: string
  body: React.ReactNode
}

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const Icon = item.kind === 'education' ? GraduationCap : Briefcase
  const accent =
    item.kind === 'education'
      ? { border: 'border-blue-500/30', dot: 'bg-blue-500', ring: 'ring-blue-500/20', label: 'text-blue-400', badge: 'bg-blue-500/10 text-blue-400' }
      : { border: 'border-violet-500/30', dot: 'bg-violet-500', ring: 'ring-violet-500/20', label: 'text-violet-400', badge: 'bg-violet-500/10 text-violet-400' }

  return (
    <li className="relative pb-10 last:pb-0">
      {/* timeline dot */}
      <span
        className={`absolute top-5 -left-[1.6rem] size-3.5 rounded-full border-2 border-bg ${accent.dot} ring-4 ${accent.ring} sm:-left-[2.1rem]`}
        aria-hidden="true"
      />

      <FadeIn delay={index * 0.06}>
        <article
          className={`rounded-2xl border border-line bg-elevated/50 p-5 transition duration-200 hover:-translate-y-0.5 hover:${accent.border}`}
        >
          {/* kind badge + icon */}
          <div className="mb-3 flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${accent.badge}`}>
              <Icon size={12} />
              {item.kind === 'education' ? 'Education' : 'Experience'}
            </span>
          </div>

          {/* title + org + meta */}
          <h3 className="font-display text-lg font-semibold leading-snug">{item.title}</h3>
          <p className="mt-0.5 text-sm font-medium text-ink/80">{item.org}</p>
          <p className="mt-1 text-xs text-faint">{item.meta}</p>

          {/* body */}
          {item.body && <div className="mt-3">{item.body}</div>}
        </article>
      </FadeIn>
    </li>
  )
}

export function Experience() {
  const items: TimelineItem[] = [
    ...portfolio.education.map((item) => ({
      kind: 'education' as const,
      id: item.id,
      title: item.degree,
      org: item.school,
      meta: `${item.start} – ${item.end} · ${item.location}`,
      body: item.detail ? (
        <p className="inline-flex items-center gap-2 rounded-xl border border-line bg-bg/60 px-3 py-1.5 text-sm text-muted">
          <span className="font-medium text-ink">CGPA:</span>
          {item.detail.replace(/^CGPA:\s*/, '')}
        </p>
      ) : null,
    })),
    ...portfolio.experience.map((item) => ({
      kind: 'experience' as const,
      id: item.id,
      title: item.position,
      org: item.company,
      meta: `${item.duration} · ${item.location}`,
      body: (
        <div className="space-y-3">
          {/* responsibilities */}
          <ul className="space-y-1.5 text-sm text-muted">
            {item.responsibilities.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-faint" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>

          {/* achievements */}
          <div>
            <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-faint">
              Key achievements
            </p>
            <ul className="space-y-1.5 text-sm text-muted">
              {item.achievements.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          {/* tech stack */}
          <ul className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {item.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line bg-bg/50 px-2.5 py-0.5 text-xs text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      ),
    })),
  ]

  return (
    <Section id="experience" labelledBy="experience-heading" className="bg-bg-soft/40">
      <SectionHeading
        id="experience-heading"
        eyebrow="Experience"
        title="Education & work history"
        description="My academic journey and practical software engineering experience."
      />

      <ol
        className="relative mx-auto max-w-3xl border-l border-line pl-8 sm:pl-10"
        aria-label="Career timeline"
      >
        {items.map((item, index) => (
          <TimelineCard key={item.id} item={item} index={index} />
        ))}
      </ol>
    </Section>
  )
}
