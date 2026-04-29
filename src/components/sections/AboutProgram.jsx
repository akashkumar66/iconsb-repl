import { Play, CheckCircle, Brain, Target, Briefcase, Award } from 'lucide-react'
import ScrollAnimation from '../ui/ScrollAnimation'

const pillars = [
  {
    icon: Brain,
    title: 'AI-Integrated Curriculum',
    desc: 'Learn to use cutting-edge AI tools like ChatGPT, Gemini & MidJourney alongside traditional marketing fundamentals.',
    color: 'from-purple-500/20 to-blue-500/20',
    border: 'border-purple-500/30',
    iconColor: 'text-purple-400',
  },
  {
    icon: Target,
    title: 'Concept Day + Agency Day',
    desc: 'Unique dual-mode learning: theory on Concept Days and hands-on real client work on Agency Days.',
    color: 'from-[#F5B800]/20 to-orange-500/20',
    border: 'border-[#F5B800]/30',
    iconColor: 'text-[#F5B800]',
  },
  {
    icon: Briefcase,
    title: 'Paid Internship',
    desc: 'Earn while you learn. Get placed in a real agency during training with a monthly stipend.',
    color: 'from-green-500/20 to-teal-500/20',
    border: 'border-green-500/30',
    iconColor: 'text-green-400',
  },
  {
    icon: Award,
    title: 'Job Guarantee',
    desc: 'We don\'t just teach — we place. 100% job assistance with verified offer letters, or full refund.',
    color: 'from-pink-500/20 to-rose-500/20',
    border: 'border-pink-500/30',
    iconColor: 'text-pink-400',
  },
]

const highlights = [
  'Quarterly updated AI syllabus',
  'Work on live client campaigns',
  'Portfolio-ready case studies',
  'Industry-recognized certifications',
  'Mentorship from agency founders',
  'Flexible weekend batches available',
]

export default function AboutProgram() {
  return (
    <section id="about-program" className="bg-[#0A1628] py-20 md:py-28 relative overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#F5B800]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollAnimation variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            About The Programme
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Not Just a Course —{' '}
            <span className="gradient-text">A Career Launchpad</span>
          </h2>
          <p className="text-[#F7F9FC]/65 text-lg max-w-2xl mx-auto leading-relaxed">
            IconsBase combines classroom learning with real agency experience. You learn the theory,
            then immediately apply it on live brand campaigns — the way top agencies train their own teams.
          </p>
        </ScrollAnimation>

        {/* Video + Highlights */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Video */}
          <ScrollAnimation variant="slideLeft">
            <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#162235] aspect-video shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                alt="IconsBase Program Overview"
                className="w-full h-full object-cover opacity-60"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628]/60 via-transparent to-[#0A1628]/40" />
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="group w-20 h-20 rounded-full bg-[#F5B800] flex items-center justify-center shadow-[0_0_40px_rgba(245,184,0,0.5)] hover:scale-110 hover:shadow-[0_0_60px_rgba(245,184,0,0.7)] transition-all duration-300">
                  <Play className="w-8 h-8 text-[#0A1628] ml-1" fill="currentColor" />
                </button>
              </div>
              {/* Badge */}
              <div className="absolute top-4 left-4 bg-[#F5B800] text-[#0A1628] text-xs font-bold px-3 py-1 rounded-full">
                Program Overview — 3 mins
              </div>
            </div>
          </ScrollAnimation>

          {/* Highlights */}
          <ScrollAnimation variant="slideRight" delay={0.1}>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight">
                What Makes IconsBase{' '}
                <span className="gradient-text">Different?</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-[#F5B800]/20 hover:bg-[#F5B800]/5 transition-all duration-200"
                  >
                    <CheckCircle className="w-5 h-5 text-[#F5B800] mt-0.5 flex-shrink-0" />
                    <span className="text-[#F7F9FC]/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>
              <a href="#demo" className="btn-primary inline-flex items-center gap-2 text-sm">
                Explore Full Curriculum →
              </a>
            </div>
          </ScrollAnimation>
        </div>

        {/* 4 Pillars */}
        <ScrollAnimation variant="fadeUp" className="mb-4 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white">
            The 4 Pillars of <span className="gradient-text">IconsBase</span>
          </h3>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {pillars.map(({ icon: Icon, title, desc, color, border, iconColor }, i) => (
            <ScrollAnimation key={title} variant="fadeUp" delay={i * 0.1}>
              <div
                className={`card-hover h-full p-6 rounded-2xl bg-gradient-to-br ${color} border ${border} flex flex-col gap-4`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${iconColor}`} />
                </div>
                <h4 className="text-white font-bold text-base">{title}</h4>
                <p className="text-[#F7F9FC]/65 text-sm leading-relaxed">{desc}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
