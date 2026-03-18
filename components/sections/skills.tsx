'use client'

import { skills } from '@/lib/data/portfolio'
import { cn } from '@/lib/utils'

const skillCategories = [
  { key: 'frontend', label: 'Frontend', description: 'Core technologies' },
  { key: 'architecture', label: 'Architecture', description: 'Systems design' },
  { key: 'stateManagement', label: 'State', description: 'Data management' },
  { key: 'tools', label: 'Tools', description: 'Development ecosystem' },
] as const

export function Skills() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <header className="mb-16 text-center">
          <h2 className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Technical Skills
          </h2>
          <p className="text-3xl md:text-4xl font-semibold text-foreground max-w-2xl mx-auto text-balance">
            Tools and technologies I work with
          </p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.key}
              className={cn(
                'group relative p-6 rounded-lg',
                'bg-card border border-border/50',
                'hover:border-primary/30 transition-all duration-300'
              )}
            >
              <div className="space-y-4">
                <div>
                  <span className="text-xs text-muted-foreground font-mono">
                    0{index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground mt-1">
                    {category.label}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {category.description}
                  </p>
                </div>

                <ul className="space-y-2">
                  {skills[category.key].map((skill) => (
                    <li
                      key={skill}
                      className="text-sm text-muted-foreground flex items-center gap-2"
                    >
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
