import { motion } from 'framer-motion'
import ScrollAnimation from '../ui/ScrollAnimation'

const benefits = [
  {
    icon: '🎓',
    title: 'Dual Certification',
    desc: 'Earn internationally recognized certifications from Google, Meta, and IconsBase upon course completion.',
  },
  {
    icon: '💼',
    title: 'Paid Internship',
    desc: 'Start earning from Day 1 of your internship phase. Real stipend, real clients, real experience.',
  },
  {
    icon: '🤖',
    title: '50+ AI Tools',
    desc: 'Master ChatGPT, Gemini, MidJourney, Canva AI, Jasper, Surfer SEO and more cutting-edge tools.',
  },
  {
    icon: '🏆',
    title: 'Merit Batch (Super 30)',
    desc: 'Top 30 aspirants selected on merit get scholarship seats with full fee waiver opportunities.',
  },
  {
    icon: '📊',
    title: 'Live Campaign Work',
    desc: 'Manage real budgets on Google Ads, Meta Ads & LinkedIn Ads for actual paying brand clients.',
  },
  {
    icon: '🤝',
    title: 'Placement Support',
    desc: 'Resume building, mock interviews, LinkedIn optimization, and direct referrals to 200+ hiring partners.',
  },
  {
    icon: '🎯',
    title: 'Portfolio Projects',
    desc: 'Graduate with 5+ documented case studies and a professional portfolio ready to show employers.',
  },
  {
    icon: '🔄',
    title: 'Lifetime Access',
    desc: 'Lifetime access to updated course materials, alumni network, and quarterly syllabus upgrades.',
  },
]

export default function WhatYouGet() {
  return (
    <section id="what-you-get" className="bg-[#162235] py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#F5B800]/4 rounded-full blur-3xl" />
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollAnimation variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            What You Get
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Everything You Need to{' '}
            <span className="gradient-text">Succeed & Get Hired</span>
          </h2>
          <p className="text-[#F7F9FC]/65 text-lg max-w-2xl mx-auto leading-relaxed">
            IconsBase is built for outcomes, not just education. Every element of the programme
            is designed to accelerate your career from zero to job-ready.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map(({ icon, title, desc }, i) => (
            <ScrollAnimation key={title} variant="fadeUp" delay={i * 0.07}>
              <div className="group card-hover h-full p-6 rounded-2xl bg-[#0A1628]/60 border border-white/8 hover:border-[#F5B800]/30 flex flex-col gap-4 relative overflow-hidden">
                {/* Hover shine */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#F5B800]/0 to-[#F5B800]/0 group-hover:from-[#F5B800]/5 group-hover:to-transparent transition-all duration-500 rounded-2xl" />
                <div className="text-4xl">{icon}</div>
                <h4 className="text-white font-bold text-base leading-snug">{title}</h4>
                <p className="text-[#F7F9FC]/60 text-sm leading-relaxed">{desc}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Certificate Preview */}
        <ScrollAnimation variant="fadeUp" delay={0.2} className="mt-20">
          <div className="bg-gradient-to-br from-[#0A1628] to-[#162235] border border-[#F5B800]/20 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-1 bg-gradient-to-r from-transparent via-[#F5B800] to-transparent" />
            <div className="text-5xl mb-4">🏅</div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
              Walk Away with Certifications That <span className="gradient-text">Employers Trust</span>
            </h3>
            <p className="text-[#F7F9FC]/65 max-w-xl mx-auto text-base leading-relaxed mb-8">
              Get certified by Google, Meta, HubSpot, and IconsBase. Our industry-recognized credentials open doors
              at top agencies and brands across India and globally.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Google Analytics', 'Meta Blueprint', 'HubSpot Academy', 'IconsBase Pro', 'SEMrush Certified'].map((cert) => (
                <span key={cert} className="tool-badge font-medium">{cert}</span>
              ))}
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
