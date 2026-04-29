import Hero from '../components/sections/Hero'
import AboutProgram from '../components/sections/AboutProgram'
import WhatYouGet from '../components/sections/WhatYouGet'
import Mentors from '../components/sections/Mentors'
import Curriculum from '../components/sections/Curriculum'
import ToolsSection from '../components/sections/ToolsSection'
import PlacementsSection from '../components/sections/PlacementsSection'
import Testimonials from '../components/sections/Testimonials'
import FAQ from '../components/sections/FAQ'
import CTASection from '../components/sections/CTASection'

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutProgram />
      <WhatYouGet />
      <ToolsSection />
      <Curriculum />
      <Mentors />
      <PlacementsSection />
      <Testimonials />
      <FAQ />
      <CTASection />
    </main>
  )
}
