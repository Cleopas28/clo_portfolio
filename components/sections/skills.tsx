"use client";

import { skills } from "@/lib/data/portfolio";
import { cn } from "@/lib/utils";

const skillCategories = [
  { key: "frontend", label: "Frontend", icon: "01", accent: "primary" },
  { key: "architecture", label: "Architecture", icon: "02", accent: "accent" },
  { key: "stateManagement", label: "State", icon: "03", accent: "primary" },
  { key: "tools", label: "Tools", icon: "04", accent: "accent" },
] as const;

export function Skills() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Artistic background elements */}
      <div className="absolute top-0 left-0 w-1/2 h-full">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-pulse-glow" />
      </div>
      <div className="absolute bottom-0 right-0 w-1/2 h-full">
        <div
          className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-accent/5 blur-3xl animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <header className="mb-20">
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm font-mono text-primary tracking-widest uppercase">
              Expertise
            </span>
            <span className="flex-1 h-px bg-gradient-to-r from-border to-transparent max-w-32" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground max-w-2xl text-balance">
            Technologies I<span className="text-gradient block">Master</span>
          </h2>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.key}
              className={cn(
                "group relative card-artistic rounded-xl p-8 hover-glow transition-all duration-500"
              )}
            >
              {/* Large background number */}
              <span className="absolute top-4 right-6 text-8xl font-serif text-border/20 select-none group-hover:text-primary/10 transition-colors">
                {category.icon}
              </span>

              <div className="relative space-y-6">
                <div className="flex items-center gap-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center text-lg font-mono font-bold",
                      category.accent === "primary"
                        ? "bg-primary/10 text-primary"
                        : "bg-accent/10 text-accent"
                    )}
                  >
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    {category.label}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills[category.key].map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className={cn(
                        "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300",
                        "bg-secondary/50 text-secondary-foreground border border-border/50",
                        "hover:border-primary/50 hover:bg-primary/10 hover:text-foreground cursor-default"
                      )}
                      style={{ animationDelay: `${skillIndex * 50}ms` }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover gradient overlay */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
