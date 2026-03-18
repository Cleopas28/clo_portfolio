'use client'

import { personalInfo, socialLinks } from '@/lib/data/portfolio'
import { MailIcon, PhoneIcon, MapPinIcon, GitHubIcon, LinkedInIcon, GlobeIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Portfolio: GlobeIcon,
}

export function Contact() {
  return (
    <section id="contact" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/50 to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left column - CTA */}
          <div className="space-y-8">
            <div>
              <h2 className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
                Get in Touch
              </h2>
              <p className="text-4xl md:text-5xl font-semibold text-foreground text-balance">
                {"Let's build something"}
                <br />
                <span className="text-primary">great together.</span>
              </p>
            </div>

            <p className="text-lg text-muted-foreground max-w-md">
              {"I'm currently available for freelance projects and contract work. Let's discuss how I can help with your next project."}
            </p>

            {/* Contact info */}
            <div className="space-y-4 pt-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-lg',
                  'bg-card border border-border/50',
                  'hover:border-primary/50 hover:bg-card/80 transition-all group'
                )}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <MailIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block">Email</span>
                  <span className="text-foreground font-medium">{personalInfo.email}</span>
                </div>
              </a>

              <a
                href={`tel:${personalInfo.phone.replace(/\s/g, '')}`}
                className={cn(
                  'flex items-center gap-4 p-4 rounded-lg',
                  'bg-card border border-border/50',
                  'hover:border-primary/50 hover:bg-card/80 transition-all group'
                )}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <PhoneIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block">Phone</span>
                  <span className="text-foreground font-medium">{personalInfo.phone}</span>
                </div>
              </a>

              <div
                className={cn(
                  'flex items-center gap-4 p-4 rounded-lg',
                  'bg-card border border-border/50'
                )}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPinIcon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="text-xs text-muted-foreground block">Location</span>
                  <span className="text-foreground font-medium">{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right column - Social + availability */}
          <div className="lg:pt-16 space-y-8">
            <div className="p-8 rounded-lg bg-card border border-border">
              <h3 className="text-lg font-semibold text-foreground mb-6">
                Connect with me
              </h3>

              <div className="space-y-4">
                {socialLinks.map((link) => {
                  const Icon = iconMap[link.name as keyof typeof iconMap]
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        'flex items-center justify-between p-4 rounded-lg',
                        'bg-secondary/50 hover:bg-secondary transition-colors group'
                      )}
                    >
                      <div className="flex items-center gap-4">
                        <Icon className="w-5 h-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                        <span className="text-foreground">{link.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{link.handle}</span>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Availability badge */}
            <div className="p-6 rounded-lg bg-primary/10 border border-primary/20">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-primary" />
                </span>
                <span className="text-foreground font-medium">{personalInfo.availability}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Open to discussing new opportunities and projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
