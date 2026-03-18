"use client";

import { personalInfo, socialLinks } from "@/lib/data/portfolio";
import { GitHubIcon, LinkedInIcon, GlobeIcon } from "@/components/icons";

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Portfolio: GlobeIcon,
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 border-t border-border/50">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left - Branding */}
          <div className="flex items-center gap-4">
            <span className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif text-xl">
              {personalInfo.shortName.charAt(0)}
            </span>
            <div>
              <span className="text-foreground font-medium block">
                {personalInfo.name}
              </span>
              <span className="text-sm text-muted-foreground">
                {personalInfo.title}
              </span>
            </div>
          </div>

          {/* Center - Social */}
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.name as keyof typeof iconMap];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                  aria-label={link.name}
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Right - Copyright */}
          <p className="text-sm text-muted-foreground">
            {currentYear} {personalInfo.shortName}. Crafted with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
