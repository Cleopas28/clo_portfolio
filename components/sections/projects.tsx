"use client";

import { projects } from "@/lib/data/portfolio";
import { cn } from "@/lib/utils";

export function Projects() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <header className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-mono text-primary tracking-widest uppercase">
              Selected Work
            </span>
            <span className="flex-1 h-px bg-gradient-to-r from-border to-transparent max-w-32" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground max-w-3xl text-balance">
            Projects that
            <span className="text-gradient block">Define Excellence</span>
          </h2>
        </header>

        <div className="space-y-8">
          {/* Featured project - larger card */}
          <article className="group relative card-artistic rounded-2xl p-10 hover-glow transition-all duration-500 overflow-hidden">
            {/* Background accent */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
              <div className="absolute inset-0 bg-gradient-to-l from-primary/20 to-transparent" />
            </div>

            <div className="relative grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-7xl font-serif text-gradient">01</span>
                </div>

                <div>
                  <h3 className="text-3xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {projects[0]?.title}
                  </h3>
                  {projects[0]?.subtitle && (
                    <p className="text-lg text-muted-foreground mt-2">
                      {projects[0].subtitle}
                    </p>
                  )}
                </div>

                <p className="text-muted-foreground leading-relaxed text-lg">
                  {projects[0]?.description}
                </p>
              </div>

              <div className="space-y-6">
                <h4 className="text-sm font-mono text-primary tracking-widest uppercase">
                  Key Achievements
                </h4>
                <ul className="space-y-4">
                  {projects[0]?.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 text-muted-foreground"
                    >
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary text-sm font-mono">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 pt-4">
                  {projects[0]?.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-sm font-mono px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* Other projects grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {projects.slice(1).map((project, index) => (
              <article
                key={project.title}
                className="group relative card-artistic rounded-xl p-8 hover-glow transition-all duration-500"
              >
                {/* Project number */}
                <span className="absolute top-6 right-8 text-5xl font-serif text-border/30 group-hover:text-primary/20 transition-colors">
                  {String(index + 2).padStart(2, "0")}
                </span>

                <div className="relative space-y-5">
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
                    {project.highlights.slice(0, 2).map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm text-muted-foreground"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-3 py-1.5 rounded-md bg-secondary/50 text-secondary-foreground border border-border/50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
