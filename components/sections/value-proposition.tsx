"use client";

import { valueProposition } from "@/lib/data/portfolio";
import { cn } from "@/lib/utils";

export function ValueProposition() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background element */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="text-center mb-20">
          <span className="text-sm font-mono text-primary tracking-widest uppercase mb-6 block">
            What I Offer
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground max-w-3xl mx-auto text-balance">
            {valueProposition.intro}
          </h2>
        </div>

        {/* Services - Horizontal scroll on mobile */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {valueProposition.services.map((service, index) => (
            <div
              key={service}
              className={cn(
                "group relative card-artistic rounded-xl p-8 hover-glow transition-all duration-500"
              )}
            >
              {/* Number */}
              <span className="text-6xl font-serif text-gradient opacity-20 absolute top-4 right-6">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative pt-12">
                <div
                  className={cn(
                    "w-12 h-12 rounded-xl flex items-center justify-center text-xl font-mono font-bold mb-6",
                    index % 2 === 0
                      ? "bg-primary/10 text-primary"
                      : "bg-accent/10 text-accent"
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </div>
                <p className="text-lg text-foreground leading-relaxed">
                  {service}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="card-artistic rounded-2xl p-10 md:p-12">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
                Why collaborate
                <span className="text-gradient block">with me?</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I bring a unique combination of technical expertise and design
                sensibility to every project, ensuring both beautiful and
                performant results.
              </p>
            </div>

            <div className="space-y-4">
              {valueProposition.benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className="flex items-center gap-5 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <div
                    className={cn(
                      "flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center",
                      index % 2 === 0 ? "bg-primary/10" : "bg-accent/10"
                    )}
                  >
                    <svg
                      className={cn(
                        "w-5 h-5",
                        index % 2 === 0 ? "text-primary" : "text-accent"
                      )}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
