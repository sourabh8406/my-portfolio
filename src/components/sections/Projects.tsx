import { portfolio } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Section } from '@/components/ui/FadeIn'
import { ProjectCard } from '@/components/sections/ProjectCard'

export function Projects() {
  return (
    <Section id="projects" labelledBy="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow="Projects"
        title="What I can build"
        description="Featured projects demonstrating full-stack engineering, clean code, and scalable architecture."
      />
      <div className="grid gap-6 lg:grid-cols-2">
        {portfolio.projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </Section>
  )
}
