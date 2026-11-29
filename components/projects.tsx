import { EditorialAnnotation, EditorialHeading } from "@pritish.budhiraja/ui"
import { ArrowUpRight } from "lucide-react"
import { featuredWork, nowBuilding, type Project, projects } from "@/lib/projects"
import { SOCIAL_LINKS } from "@/lib/site-config"

function ProjectTags({ tags }: { tags: string[] }) {
  return (
    <div className="mt-2.5 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-md border border-border bg-muted/40 px-2 py-0.5 text-[11px]"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function ProjectLinks({ links }: { links: Project["links"] }) {
  if (links.length === 0) return null
  return (
    <div className="mt-2.5 flex flex-wrap gap-3">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
        >
          {link.label}
          <ArrowUpRight className="h-3 w-3" />
        </a>
      ))}
    </div>
  )
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className="rounded-md border border-dashed border-border px-4 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <h3 className="font-medium">{project.title}</h3>
        <p className="font-mono text-[11px] text-muted-foreground">{project.context}</p>
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      <ProjectTags tags={project.tags} />
      <ProjectLinks links={project.links} />
    </article>
  )
}

export default function Projects() {
  const count = projects.length + 1

  return (
    <section id="work" className="relative scroll-mt-14 px-4 py-8 sm:px-6">
      <EditorialAnnotation side="left" rotate={7} className="top-8">
        built, not mocked
      </EditorialAnnotation>
      <div className="mb-5 flex items-baseline justify-between gap-3">
        <EditorialHeading className="text-2xl">
          Projects
          <span className="ml-1.5 font-mono text-sm font-normal not-italic text-muted-foreground">
            ({count})
          </span>
        </EditorialHeading>
        <a
          href={SOCIAL_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
        >
          GitHub
        </a>
      </div>

      <div className="mb-6 grid gap-3">
        <FeaturedProject project={featuredWork} />
        <FeaturedProject project={nowBuilding} />
      </div>

      <div className="divide-y divide-dashed divide-border border-y border-dashed border-border">
        {projects.map((project) => (
          <article key={project.title} className="py-4">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h3 className="font-medium">{project.title}</h3>
              <p className="font-mono text-[11px] text-muted-foreground">{project.context}</p>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
              {project.summary}
            </p>
            <ProjectTags tags={project.tags} />
            <ProjectLinks links={project.links} />
          </article>
        ))}
      </div>
    </section>
  )
}
