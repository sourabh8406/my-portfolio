import { portfolio } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { FadeIn, Section } from '@/components/ui/FadeIn'

export function About() {
  return (
    <Section id="about" labelledBy="about-heading">
      <SectionHeading
        id="about-heading"
        eyebrow="About"
        title="Engineer first. AI when it earns its place."
        description="A CSE student building backend systems, full-stack products, and grounded AI features."
      />
      <FadeIn className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
        {portfolio.about.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </FadeIn>
    </Section>
  )
}
