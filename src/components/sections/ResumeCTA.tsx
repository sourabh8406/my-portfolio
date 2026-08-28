import { Eye, FileDown } from 'lucide-react'
import { portfolio } from '@/data/portfolio'
import { Button } from '@/components/ui/Button'
import { FadeIn, Section } from '@/components/ui/FadeIn'

export function ResumeCTA() {
  return (
    <Section id="resume" labelledBy="resume-heading">
      <FadeIn>
        <div className="rounded-3xl border border-line bg-linear-to-br from-blue-500/10 via-elevated/60 to-violet-500/10 px-6 py-12 text-center sm:px-10">
          <h2 id="resume-heading" className="font-display text-3xl font-semibold tracking-tight">
            Interested in working together?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted sm:text-base">
            Download my resume to learn more about my technical skills, projects, education, and
            experience.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={portfolio.resumePath} download="Sourabh-Manjhi-Resume.pdf">
              <FileDown size={16} />
              Download Resume
            </Button>
            <Button href={portfolio.resumePath} external variant="secondary">
              <Eye size={16} />
              View Resume
            </Button>
          </div>
        </div>
      </FadeIn>
    </Section>
  )
}
