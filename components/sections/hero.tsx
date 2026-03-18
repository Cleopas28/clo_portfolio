'use client'

import { useEffect, useRef } from 'react'
import { personalInfo, socialLinks } from '@/lib/data/portfolio'
import { GitHubIcon, LinkedInIcon, GlobeIcon } from '@/components/icons'
import { cn } from '@/lib/utils'

const iconMap = {
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  Portfolio: GlobeIcon,
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 100
      const y = ((e.clientY - rect.top) / rect.height) * 100
      container.style.setProperty('--mouse-x', `${x}%`)
      container.style.setProperty('--mouse-y', `${y}%`)
    }

    container.addEventListener('mousemove', handleMouseMove)
    return () => container.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      ref={containerRef}
      id="about"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(
            600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            oklch(0.75 0.15 175 / 0.08),
            transparent 40%
          )
        `,
      }}
    >
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(var(--foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--foreground) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
      
      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Main content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                {personalInfo.name.split(' ')[0]}{' '}
                <span className="text-primary">{personalInfo.name.split(' ').slice(1).join(' ')}</span>
              </h1>
              <p className="text-xl md:text-2xl text-primary font-medium">
                {personalInfo.title}
              </p>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              <span className="italic text-foreground">{personalInfo.tagline}</span>{' '}
              {personalInfo.description}
            </p>
            
            {/* Social links */}
            <div className="flex items-center gap-6 pt-4">
              {socialLinks.map((link) => {
                const Icon = iconMap[link.name as keyof typeof iconMap]
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'group flex items-center gap-2 text-muted-foreground',
                      'hover:text-foreground transition-colors'
                    )}
                    aria-label={link.name}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-sm hidden sm:inline group-hover:text-primary transition-colors">
                      {link.handle}
                    </span>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Right column - Navigation hints */}
          <nav className="hidden lg:flex flex-col items-start gap-3 pl-16 border-l border-border/50">
            {[
              { label: 'ABOUT', href: '#about' },
              { label: 'EXPERIENCE', href: '#experience' },
              { label: 'PROJECTS', href: '#projects' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="w-8 h-px bg-muted-foreground group-hover:w-16 group-hover:bg-foreground transition-all" />
                <span className="text-xs tracking-widest font-medium">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs tracking-widest">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-muted-foreground to-transparent" />
        </div>
      </div>
    </section>
  )
}
