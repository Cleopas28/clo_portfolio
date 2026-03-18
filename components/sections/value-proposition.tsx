'use client'

import { valueProposition } from '@/lib/data/portfolio'
import { cn } from '@/lib/utils'

export function ValueProposition() {
  return (
    <section className="py-24 relative">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left column - Services */}
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
                What I Offer
              </h2>
              <p className="text-3xl md:text-4xl font-semibold text-foreground text-balance">
                {valueProposition.intro}
              </p>
            </div>

            <ul className="space-y-4">
              {valueProposition.services.map((service, index) => (
                <li
                  key={service}
                  className={cn(
                    'flex items-start gap-4 p-4 rounded-lg',
                    'bg-card/50 border border-border/30',
                    'hover:border-primary/30 transition-colors'
                  )}
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary text-sm font-medium shrink-0">
                    {index + 1}
                  </span>
                  <span className="text-foreground pt-1">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column - Benefits */}
          <div className="lg:pt-16">
            <div className="relative p-8 rounded-lg bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                Why work with me
              </h3>

              <div className="space-y-6">
                {valueProposition.benefits.map((benefit, index) => (
                  <div key={benefit} className="flex items-center gap-4">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                      <svg
                        className="w-5 h-5 text-primary"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>

              {/* Decorative element */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
