import { MotionConfig } from 'framer-motion'
import { AmbientBackground } from '@/components/layout/AmbientBackground'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { BentoSection } from '@/features/bento/BentoSection'
import { ContactSection } from '@/features/contact/ContactSection'
import { Hero } from '@/features/hero/Hero'
import { NotesSection } from '@/features/notes/NotesSection'
import { ProjectsSection } from '@/features/projects/ProjectsSection'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackground />
      <div className="site-shell" id="top">
        <Navbar />
        <main>
          <Hero />
          <BentoSection />
          <ProjectsSection />
          <NotesSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
