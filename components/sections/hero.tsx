"use client";

import { useEffect, useRef, useState } from "react";
import { personalInfo, socialLinks } from "@/lib/data/portfolio";
import { GitHubIcon, LinkedInIcon, GlobeIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Portfolio: GlobeIcon,
};

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setMousePos({ x, y });
    };

    container.addEventListener("mousemove", handleMouseMove);
    return () => container.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const firstName = personalInfo.name.split(" ")[0];
  const lastName = personalInfo.name.split(" ").slice(1).join(" ");

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Interactive gradient that follows cursor */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          background: `
            radial-gradient(
              800px circle at ${mousePos.x}% ${mousePos.y}%,
              oklch(0.78 0.18 60 / 0.12),
              transparent 40%
            )
          `,
        }}
      />

      {/* Geometric line patterns */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03]"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="grid"
            width="80"
            height="80"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 80 0 L 0 0 0 80"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Decorative shapes */}
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 animate-morph animate-pulse-glow"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.78 0.18 60 / 0.1), oklch(0.70 0.15 340 / 0.05))",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-32">
        <div className="grid lg:grid-cols-[1fr_auto] gap-16 items-center">
          {/* Main content */}
          <div className="space-y-10">
            {/* Eyebrow text */}
            <div className="flex items-center gap-4">
              <span className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />
              <span className="text-sm font-mono text-muted-foreground tracking-widest uppercase">
                Senior Frontend Engineer
              </span>
            </div>

            {/* Name - artistic typography */}
            <div className="space-y-2">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-serif font-medium tracking-tight">
                <span className="block text-foreground">{firstName}</span>
                <span className="block text-gradient-animated">{lastName}</span>
              </h1>
            </div>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              <span className="text-foreground font-medium">
                {personalInfo.tagline}
              </span>{" "}
              <span className="text-muted-foreground">
                {personalInfo.description}
              </span>
            </p>

            {/* Social links with artistic styling */}
            <div className="flex items-center gap-8 pt-6">
              {socialLinks.map((link, index) => {
                const Icon = iconMap[link.name as keyof typeof iconMap];
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "group relative flex items-center gap-3 py-3 px-1",
                      "text-muted-foreground hover:text-foreground transition-all duration-300"
                    )}
                    aria-label={link.name}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Icon className="w-5 h-5 group-hover:text-primary transition-colors" />
                    <span className="text-sm font-medium hidden sm:inline">
                      {link.handle}
                    </span>
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
                  </a>
                );
              })}
            </div>

            {/* CTA */}
            <div className="pt-4">
              <a
                href="#contact"
                className={cn(
                  "inline-flex items-center gap-3 px-8 py-4 rounded-full",
                  "bg-primary text-primary-foreground font-medium",
                  "hover-glow transition-all duration-300",
                  "hover:scale-105"
                )}
              >
                {"Let's Work Together"}
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right side - artistic element */}
          <div className="hidden lg:block relative">
            <div className="relative w-80 h-80">
              {/* Rotating ring */}
              <div
                className="absolute inset-0 rounded-full border border-border/30 animate-[spin_20s_linear_infinite]"
                style={{ borderStyle: "dashed" }}
              />

              {/* Inner decorative circles */}
              <div className="absolute inset-8 rounded-full border border-primary/20" />
              <div className="absolute inset-16 rounded-full border border-accent/20" />

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-6xl font-serif text-gradient">4+</span>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-2">
                    Years of
                    <br />
                    Experience
                  </p>
                </div>
              </div>

              {/* Floating skill badges */}
              {["React", "TypeScript", "D3.js"].map((skill, i) => (
                <div
                  key={skill}
                  className={cn(
                    "absolute px-3 py-1.5 rounded-full glass text-xs font-medium text-foreground",
                    "animate-float"
                  )}
                  style={{
                    top: `${20 + i * 30}%`,
                    [i % 2 === 0 ? "left" : "right"]: "-20%",
                    animationDelay: `${i * 0.5}s`,
                  }}
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className="text-xs font-mono text-muted-foreground tracking-widest">
            SCROLL
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/50 to-transparent" />
        </div>
      </div>
    </section>
  );
}
