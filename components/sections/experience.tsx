"use client";

import { experience } from "@/lib/data/portfolio";
import { ArrowUpRightIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export function Experience() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent hidden lg:block" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <header className="mb-20 text-center">
          <span className="inline-block text-sm font-mono text-primary tracking-widest uppercase mb-4">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground text-balance line-decoration mx-auto after:left-1/2 after:-translate-x-1/2">
            Where I've Made
            <span className="text-gradient block">an Impact</span>
          </h2>
        </header>

        <div className="relative space-y-16 lg:space-y-24">
          {experience.map((job, index) => (
            <article
              key={job.company}
              className={cn(
                "group relative",
                index % 2 === 0 ? "lg:pr-[50%]" : "lg:pl-[50%]"
              )}
            >
              {/* Timeline dot */}
              <div
                className={cn(
                  "hidden lg:flex absolute top-0 w-4 h-4 rounded-full bg-background border-2 border-primary z-10",
                  index % 2 === 0
                    ? "right-[calc(50%-8px)]"
                    : "left-[calc(50%-8px)]"
                )}
              >
                <span className="absolute inset-0 rounded-full bg-primary animate-ping opacity-20" />
              </div>

              <div
                className={cn(
                  "card-artistic rounded-xl p-8 hover-glow transition-all duration-500",
                  index % 2 === 0 ? "lg:mr-12" : "lg:ml-12"
                )}
              >
                {/* Year badge */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl font-serif text-gradient">
                    {job.period.split(" ")[0]}
                  </span>
                  <div className="flex-1 h-px bg-gradient-to-r from-border to-transparent" />
                  <span className="text-xs font-mono text-primary px-3 py-1 rounded-full border border-primary/30">
                    {job.type}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors flex items-center gap-2">
                        {job.role}
                        <ArrowUpRightIcon className="w-5 h-5 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all text-primary" />
                      </h3>
                      <p className="text-muted-foreground mt-1 font-medium">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {job.description}
                  </p>

                  {/* Highlights with artistic bullets */}
                  <ul className="space-y-3 pt-4">
                    {job.highlights.map((highlight, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-4 text-sm text-muted-foreground"
                      >
                        <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-mono">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 pt-6">
                    {job.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-3 py-1.5 rounded-md bg-secondary/50 text-secondary-foreground border border-border/50 hover:border-primary/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
