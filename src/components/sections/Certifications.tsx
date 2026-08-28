import { Award } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FadeIn, Section } from '@/components/ui/FadeIn'

export function Certifications() {
  return (
    <Section id="certifications" labelledBy="certs-heading" className="bg-bg-soft/40">
      <SectionHeading
        id="certs-heading"
        eyebrow="Certifications"
        title="Verified Certifications & Training"
        description="Specialized programs, industry certifications, and technical training."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        {portfolio.certifications.map((cert, index) => (
          <FadeIn key={cert.id} delay={index * 0.05}>
            <article className="flex h-full flex-col rounded-2xl border border-line bg-elevated/50 p-6 transition duration-200 hover:-translate-y-0.5 hover:border-accent/30">
              <div className="flex items-center gap-3">
                <div className="inline-flex size-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-ink">{cert.name}</h3>
                  <p className="text-xs font-medium text-muted">{cert.organization}</p>
                </div>
              </div>

              {'highlights' in cert && Array.isArray(cert.highlights) && cert.highlights.length > 0 && (
                <ul className="mt-4 space-y-1.5 text-xs text-muted">
                  {cert.highlights.map((item: string) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}
