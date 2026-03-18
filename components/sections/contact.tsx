"use client";

import { personalInfo, socialLinks } from "@/lib/data/portfolio";
import {
  MailIcon,
  PhoneIcon,
  MapPinIcon,
  GitHubIcon,
  LinkedInIcon,
  GlobeIcon,
} from "@/components/icons";
import { cn } from "@/lib/utils";

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Portfolio: GlobeIcon,
};

export function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-72 h-72 rounded-full bg-accent/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-5 gap-16">
          {/* Left column - CTA */}
          <div className="lg:col-span-3 space-y-10">
            <div>
              <span className="text-sm font-mono text-primary tracking-widest uppercase mb-6 block">
                Get in Touch
              </span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight">
                {"Let's create"}
                <br />
                <span className="text-gradient-animated">something</span>
                <br />
                {"extraordinary."}
              </h2>
            </div>

            <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
              {
                "I'm currently available for freelance projects and contract work. Whether you need complex data visualizations, scalable frontends, or technical consultation."
              }
            </p>

            {/* Large email CTA */}
            <a
              href={`mailto:${personalInfo.email}`}
              className={cn(
                "group inline-flex items-center gap-6 p-6 rounded-2xl",
                "card-artistic hover-glow transition-all duration-500"
              )}
            >
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <MailIcon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest block mb-1">
                  Email me at
                </span>
                <span className="text-xl text-foreground font-medium group-hover:text-primary transition-colors">
                  {personalInfo.email}
                </span>
              </div>
            </a>
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Contact cards */}
            <div className="space-y-4">
              <a
                href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
                className={cn(
                  "flex items-center gap-4 p-5 rounded-xl",
                  "card-artistic hover-glow transition-all duration-300 group"
                )}
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <PhoneIcon className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block">
                    Phone
                  </span>
                  <span className="text-foreground font-medium">
                    {personalInfo.phone}
                  </span>
                </div>
              </a>

              <div
                className={cn(
                  "flex items-center gap-4 p-5 rounded-xl",
                  "card-artistic"
                )}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPinIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block">
                    Location
                  </span>
                  <span className="text-foreground font-medium">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div className="card-artistic rounded-xl p-6">
              <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-widest mb-6">
                Connect
              </h3>

              <div className="space-y-3">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.name as keyof typeof iconMap];
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        "flex items-center justify-between p-4 rounded-lg",
                        "bg-secondary/30 hover:bg-secondary/50 transition-all group"
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="text-foreground">{link.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground font-mono">
                        {link.handle}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability badge */}
            <div className="card-artistic rounded-xl p-6 border-primary/20">
              <div className="flex items-center gap-4">
                <span className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-primary" />
                </span>
                <div>
                  <span className="text-foreground font-semibold block">
                    {personalInfo.availability}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Open to new opportunities
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
