'use client'

import { experience } from '@/lib/data/portfolio'
import { ArrowUpRightIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

export function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/30 to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <header className="mb-16">
          <h2 className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Experience
          </h2>
          <p className="text-3xl md:text-4xl font-semibold text-foreground max-w-2xl text-balance">
            Building production-grade applications for enterprise clients
          </p>
        </header>

        <div className="space-y-8">
          {experience.map((job, index) => (
            <article
              key={job.company}
              className={cn(
                'group relative p-8 rounded-lg transition-all duration-300',
                'bg-card/50 hover:bg-card border border-border/50 hover:border-border',
                'hover:shadow-lg hover:shadow-primary/5'
              )}
            >
              <div className="grid md:grid-cols-[200px_1fr] gap-8">
                {/* Timeline column */}
                <div className="space-y-2">
                  <time className="text-sm text-muted-foreground font-mono">
                    {job.period}
                  </time>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-primary/80 px-2 py-1 bg-primary/10 rounded">
                      {job.type}
                    </span>
                  </div>
                </div>

                {/* Content column */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                        {job.role}
                        <span className="text-muted-foreground">·</span>
                        {job.company}
                        <ArrowUpRightIcon className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all text-primary" />
                      </h3>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {job.description}
                  </p>

                  <ul className="space-y-2">
                    {job.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Index number */}
              <span className="absolute top-4 right-4 text-6xl font-bold text-border/50 select-none">
                0{index + 1}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
