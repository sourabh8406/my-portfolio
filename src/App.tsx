import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Experience } from '@/components/sections/Experience'
import { Certifications } from '@/components/sections/Certifications'
import { ResumeCTA } from '@/components/sections/ResumeCTA'
import { Contact } from '@/components/sections/Contact'
import { ScrollToTop } from '@/components/ui/ScrollToTop'

export default function App() {
  return (
    <div className="min-h-svh">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <ResumeCTA />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
