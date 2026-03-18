'use client'

import { projects } from '@/lib/data/portfolio'
import { ChartIcon, CodeIcon, ExternalLinkIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

const projectIcons = [ChartIcon, CodeIcon, ExternalLinkIcon]

export function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mb-16">
          <h2 className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Projects
          </h2>
          <p className="text-3xl md:text-4xl font-semibold text-foreground max-w-2xl text-balance">
            Featured work and key contributions
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => {
            const Icon = projectIcons[index % projectIcons.length]
            return (
              <article
                key={project.title}
                className={cn(
                  'group relative flex flex-col p-6 rounded-lg',
                  'bg-card border border-border/50',
                  'hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5',
                  'transition-all duration-500',
                  index === 0 && 'md:col-span-2 lg:col-span-2'
                )}
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {project.subtitle}
                      </p>
                    )}
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-6 mt-auto">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Hover gradient */}
                <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
