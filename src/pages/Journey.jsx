import ScrollAnimation from '../components/ui/ScrollAnimation'
import Curriculum from '../components/sections/Curriculum'
import CTASection from '../components/sections/CTASection'
import { Calendar, Users, Briefcase, Award, ArrowRight } from 'lucide-react'

const phases = [
  {
    phase: 'Phase 1',
    duration: 'Week 1–4',
    title: 'Foundation & AI Onboarding',
    desc: 'Build your base in digital marketing, set up AI tools, understand funnels, and start analytics. You\'ll run your first mini-campaign by Week 3.',
    icon: '🧱',
    color: 'border-blue-500/30 bg-blue-500/5',
  },
  {
    phase: 'Phase 2',
    duration: 'Week 5–8',
    title: 'Specialisation — SEO, Paid Ads & Social',
    desc: 'Deep dive into SEO, Google Ads, Meta Ads, and social media strategy. Concept Days teach theory; Agency Days apply it immediately on live accounts.',
    icon: '🚀',
    color: 'border-[#F5B800]/30 bg-[#F5B800]/5',
  },
  {
    phase: 'Phase 3',
    duration: 'Week 9–12',
    title: 'Advanced Tools, Automation & Portfolio',
    desc: 'Master email automation, CRM, AI workflows, and WhatsApp marketing. Build your portfolio with 5 documented case studies from real campaigns.',
    icon: '⚙️',
    color: 'border-purple-500/30 bg-purple-500/5',
  },
  {
    phase: 'Phase 4',
    duration: 'Month 4–6',
    title: 'Paid Internship & Placement Drive',
    desc: 'You\'re placed in a real agency, earning a stipend while gaining professional experience. Simultaneously, our placement team starts matching you with job opportunities.',
    icon: '💼',
    color: 'border-green-500/30 bg-green-500/5',
  },
]

const batchOptions = [
  { type: 'Weekday Batch', timing: 'Mon–Fri | 6:00 PM – 9:00 PM', seats: '15 seats left', tag: 'Most Popular' },
  { type: 'Weekend Batch', timing: 'Sat–Sun | 9:00 AM – 1:00 PM', seats: '8 seats left', tag: 'Flexible' },
  { type: 'Morning Batch', timing: 'Mon–Fri | 8:00 AM – 10:00 AM', seats: '12 seats left', tag: 'Early Bird' },
]

export default function Journey() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] bg-[#F5B800]/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollAnimation variant="fadeUp">
            <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Your Learning Journey
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              From Zero to<br />
              <span className="gradient-text">Hired in 6 Months</span>
            </h1>
            <p className="text-[#F7F9FC]/65 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              A structured, outcome-driven roadmap built for absolute beginners and career changers.
              Every week is designed to bring you closer to your first or next marketing role.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="bg-[#162235] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation variant="fadeUp" className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              The 4-Phase <span className="gradient-text">Learning Roadmap</span>
            </h2>
          </ScrollAnimation>

          <div className="space-y-6">
            {phases.map(({ phase, duration, title, desc, icon, color }, i) => (
              <ScrollAnimation key={phase} variant={i % 2 === 0 ? 'slideLeft' : 'slideRight'} delay={i * 0.1}>
                <div className={`card-hover p-6 md:p-8 rounded-2xl border ${color} flex flex-col md:flex-row items-start md:items-center gap-6`}>
                  <div className="text-5xl flex-shrink-0">{icon}</div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="bg-[#F5B800]/15 text-[#F5B800] text-xs font-bold px-3 py-1 rounded-full border border-[#F5B800]/25">{phase}</span>
                      <span className="text-[#F7F9FC]/50 text-xs flex items-center gap-1"><Calendar className="w-3 h-3" /> {duration}</span>
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
                    <p className="text-[#F7F9FC]/65 text-sm leading-relaxed">{desc}</p>
                  </div>
                  <ArrowRight className="w-6 h-6 text-[#F5B800]/40 flex-shrink-0 hidden md:block" />
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      <Curriculum />

      {/* Batch Timings */}
      <section className="bg-[#0A1628] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation variant="fadeUp" className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Choose Your <span className="gradient-text">Batch Timing</span>
            </h2>
            <p className="text-[#F7F9FC]/60">Flexible schedules designed for students and working professionals alike.</p>
          </ScrollAnimation>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {batchOptions.map(({ type, timing, seats, tag }, i) => (
              <ScrollAnimation key={type} variant="fadeUp" delay={i * 0.1}>
                <div className="card-hover bg-[#162235] border border-white/8 hover:border-[#F5B800]/30 rounded-2xl p-6 text-center relative overflow-hidden group">
                  {tag && (
                    <span className="absolute top-3 right-3 bg-[#F5B800] text-[#0A1628] text-[10px] font-black px-2 py-0.5 rounded-full">
                      {tag}
                    </span>
                  )}
                  <div className="w-14 h-14 rounded-full bg-[#F5B800]/10 border border-[#F5B800]/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#F5B800]/20 transition-all">
                    <Calendar className="w-6 h-6 text-[#F5B800]" />
                  </div>
                  <h4 className="text-white font-bold text-base mb-2">{type}</h4>
                  <p className="text-[#F7F9FC]/60 text-sm mb-3">{timing}</p>
                  <div className="inline-flex items-center gap-1.5 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium px-3 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                    {seats}
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </main>
  )
}
