import { ExternalLink, FileText } from 'lucide-react'
import { GithubIcon } from '@/components/ui/BrandIcons'
import type { Project } from '@/data/portfolio'
import { Button } from '@/components/ui/Button'
import { FadeIn } from '@/components/ui/FadeIn'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <FadeIn delay={index * 0.05}>
      <article className="group overflow-hidden rounded-3xl border border-line bg-elevated/40 transition duration-200 hover:-translate-y-1 hover:border-accent/30">
        <div className="relative overflow-hidden border-b border-line bg-bg">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.04] sm:h-60"
          />
        </div>
        <div className="p-6 sm:p-7">
          <p className="text-xs font-medium tracking-wide text-accent uppercase">{project.tagline}</p>
          <h3 className="font-display mt-2 text-xl font-semibold">{project.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            <span className="font-medium text-ink">Problem: </span>
            {project.problem}
          </p>
          <ul className="mt-4 grid gap-1.5 text-sm text-muted sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex gap-2">
                <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button href={project.github} external variant="secondary">
              <GithubIcon size={16} />
              GitHub
            </Button>
            <Button href={project.live} external variant="outline">
              <ExternalLink size={16} />
              Live Demo
            </Button>
            {project.caseStudy ? (
              <Button href={project.caseStudy} external variant="ghost">
                <FileText size={16} />
                Case Study
              </Button>
            ) : null}
          </div>
        </div>
      </article>
    </FadeIn>
  )
}
