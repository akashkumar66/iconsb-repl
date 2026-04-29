import ScrollAnimation from '../components/ui/ScrollAnimation'
import Mentors from '../components/sections/Mentors'
import CTASection from '../components/sections/CTASection'
import { Target, Heart, Zap, Users, TrendingUp, Globe } from 'lucide-react'

const values = [
  { icon: Target, title: 'Outcomes Over Certificates', desc: 'We measure success by your job offer letter, not your exam score. Every decision we make is guided by what gets you hired.', color: 'text-[#F5B800] bg-[#F5B800]/10 border-[#F5B800]/20' },
  { icon: Zap, title: 'AI-First Mindset', desc: 'The industry is changing fast. We update our curriculum every quarter so you always learn what agencies and brands are actually using today.', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
  { icon: Heart, title: 'Mentorship, Not Just Teaching', desc: 'Our mentors stay connected beyond graduation. They open doors, make intros, and champion your career for years after you complete the programme.', color: 'text-pink-400 bg-pink-500/10 border-pink-500/20' },
  { icon: Users, title: 'Community First', desc: 'The IconsBase alumni network spans 500+ professionals. We actively connect you with peers, seniors, and collaborators across the industry.', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
  { icon: TrendingUp, title: 'Real Agency Experience', desc: 'The Agency Day model isn\'t theoretical. You work on real accounts with real budgets, making real decisions — the way elite marketing teams operate.', color: 'text-green-400 bg-green-500/10 border-green-500/20' },
  { icon: Globe, title: 'Global Perspective, India Focus', desc: 'We draw from global best practices but apply them to the Indian market — the world\'s fastest-growing digital economy.', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' },
]

const milestones = [
  { year: '2018', title: 'IconsBase Founded', desc: 'Started as a boutique digital marketing consultancy with a vision to bridge the gap between agency talent and industry demand.' },
  { year: '2020', title: 'First Training Cohort', desc: 'Launched the first training cohort of 12 students. All 12 placed within 60 days. The concept was validated.' },
  { year: '2022', title: 'Agency Day Model Launched', desc: 'Introduced the industry-first Agency Day model, where students work on live campaigns from Day 1 of the programme.' },
  { year: '2023', title: 'AI Integration', desc: 'Became one of the first institutes in India to integrate AI tools like ChatGPT, MidJourney, and Gemini into the core curriculum.' },
  { year: '2024', title: 'Super 30 Merit Batch', desc: 'Launched the Super 30 scholarship programme to make world-class marketing education accessible to all meritorious students.' },
  { year: '2025', title: '500+ Placements', desc: 'Crossed the milestone of 500+ successful placements across agencies, startups, and D2C brands across India.' },
]

export default function About() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#F5B800]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollAnimation variant="fadeUp">
            <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              About IconsBase
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              We Build Careers,<br />
              <span className="gradient-text">Not Just Marketers</span>
            </h1>
            <p className="text-[#F7F9FC]/65 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              IconsBase was founded by agency veterans who were frustrated with the gap between
              what marketing courses taught and what agencies actually needed. We decided to fix that — from the inside.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-[#162235] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation variant="fadeUp" className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What We <span className="gradient-text">Stand For</span>
            </h2>
            <p className="text-[#F7F9FC]/60 max-w-xl mx-auto">Our values aren't just posters on a wall — they shape every class, every placement, and every interaction.</p>
          </ScrollAnimation>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map(({ icon: Icon, title, desc, color }, i) => (
              <ScrollAnimation key={title} variant="fadeUp" delay={i * 0.08}>
                <div className={`card-hover h-full p-6 rounded-2xl border flex flex-col gap-4 ${color.split(' ').slice(1).join(' ')}`}>
                  <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color.split(' ')[0]}`} />
                  </div>
                  <h4 className="text-white font-bold text-base">{title}</h4>
                  <p className="text-[#F7F9FC]/60 text-sm leading-relaxed">{desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#0A1628] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation variant="fadeUp" className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our <span className="gradient-text">Story So Far</span>
            </h2>
          </ScrollAnimation>
          <div className="relative pl-8 border-l-2 border-[#F5B800]/25 space-y-10">
            {milestones.map(({ year, title, desc }, i) => (
              <ScrollAnimation key={year} variant="slideLeft" delay={i * 0.08}>
                <div className="relative">
                  <div className="absolute -left-[2.35rem] w-5 h-5 rounded-full bg-[#F5B800] border-4 border-[#0A1628] shadow-[0_0_12px_rgba(245,184,0,0.5)]" />
                  <div className="bg-[#162235] border border-white/8 hover:border-[#F5B800]/25 rounded-xl p-5 transition-all duration-300">
                    <span className="text-[#F5B800] text-xs font-bold tracking-widest uppercase">{year}</span>
                    <h4 className="text-white font-bold text-base mt-1 mb-2">{title}</h4>
                    <p className="text-[#F7F9FC]/60 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      <Mentors />
      <CTASection />
    </main>
  )
}
