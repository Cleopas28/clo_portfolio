import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Hero } from '@/components/sections/hero'
import { Experience } from '@/components/sections/experience'
import { Projects } from '@/components/sections/projects'
import { Skills } from '@/components/sections/skills'
import { ValueProposition } from '@/components/sections/value-proposition'
import { Contact } from '@/components/sections/contact'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <ValueProposition />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
