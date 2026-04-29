import { TrendingUp, Briefcase, Building, DollarSign, MapPin, Clock } from 'lucide-react'
import ScrollAnimation from '../ui/ScrollAnimation'

const stats = [
  { value: '95%', label: 'Placement Rate', icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
  { value: '500+', label: 'Students Placed', icon: Briefcase, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  { value: '200+', label: 'Hiring Partners', icon: Building, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
  { value: '₹8.5L', label: 'Avg. Starting Package', icon: DollarSign, color: 'text-[#F5B800]', bg: 'bg-[#F5B800]/10 border-[#F5B800]/20' },
]

const placements = [
  { company: 'Google', logo: 'G', role: 'Digital Marketing Analyst', package: '₹12L', color: 'bg-blue-500' },
  { company: 'Amazon', logo: 'A', role: 'Performance Marketing Mgr', package: '₹14L', color: 'bg-orange-500' },
  { company: 'Swiggy', logo: 'S', role: 'Growth Marketing Lead', package: '₹10L', color: 'bg-orange-600' },
  { company: 'Razorpay', logo: 'R', role: 'SEO & Content Specialist', package: '₹9L', color: 'bg-blue-700' },
  { company: 'Nykaa', logo: 'N', role: 'Social Media Manager', package: '₹7.5L', color: 'bg-pink-600' },
  { company: 'Zepto', logo: 'Z', role: 'Paid Media Specialist', package: '₹8L', color: 'bg-purple-600' },
]

const process = [
  { step: '01', title: 'Resume & Portfolio', desc: 'AI-powered resume writing with ATS optimization and a curated portfolio of your campaign case studies.' },
  { step: '02', title: 'LinkedIn Makeover', desc: 'Full LinkedIn profile optimization that gets you noticed by recruiters and generates inbound opportunities.' },
  { step: '03', title: 'Mock Interviews', desc: '3 rounds of mock interviews with industry professionals, followed by detailed feedback sessions.' },
  { step: '04', title: 'Direct Referrals', desc: 'Warm introductions to our 200+ hiring partner network, including top agencies and product companies.' },
  { step: '05', title: 'Offer Letter', desc: 'You receive a confirmed offer letter — or we extend your support until you do. No time limit.' },
]

export default function PlacementsSection() {
  return (
    <section id="placements" className="bg-[#162235] py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-green-500/4 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#F5B800]/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <ScrollAnimation variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-green-500/10 border border-green-500/25 text-green-400 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Placements & Career Outcomes
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
            A Job Guarantee,{' '}
            <span className="gradient-text">Not Just a Promise</span>
          </h2>
          <p className="text-[#F7F9FC]/65 text-lg max-w-2xl mx-auto">
            We back our training with a written commitment. If you complete all modules and don't get placed,
            we return 100% of your fee — no questions asked.
          </p>
        </ScrollAnimation>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {stats.map(({ value, label, icon: Icon, color, bg }, i) => (
            <ScrollAnimation key={label} variant="scaleUp" delay={i * 0.1}>
              <div className={`card-hover p-6 rounded-2xl border flex flex-col items-center gap-3 text-center ${bg}`}>
                <div className={`w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <div className={`text-3xl font-extrabold ${color}`}>{value}</div>
                <p className="text-[#F7F9FC]/65 text-sm">{label}</p>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Placement Cards */}
        <ScrollAnimation variant="fadeUp" className="mb-4">
          <h3 className="text-xl md:text-2xl font-bold text-white text-center mb-10">
            Our Students Work at <span className="gradient-text">Top Companies</span>
          </h3>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {placements.map(({ company, logo, role, package: pkg, color }, i) => (
            <ScrollAnimation key={company} variant="fadeUp" delay={i * 0.08}>
              <div className="card-hover bg-[#0A1628]/60 border border-white/8 hover:border-[#F5B800]/25 rounded-xl p-5 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-white font-black text-lg flex-shrink-0`}>
                  {logo}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{company}</p>
                  <p className="text-[#F7F9FC]/60 text-xs truncate">{role}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-[#F5B800] font-bold text-sm">{pkg}</p>
                  <p className="text-[#F7F9FC]/40 text-xs">CTC</p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Placement Process */}
        <ScrollAnimation variant="fadeUp">
          <h3 className="text-xl md:text-2xl font-bold text-white text-center mb-10">
            Our <span className="gradient-text">5-Step Placement Process</span>
          </h3>
        </ScrollAnimation>

        <div className="relative">
          <div className="hidden md:block absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#F5B800]/30 to-transparent" />
          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {process.map(({ step, title, desc }, i) => (
              <ScrollAnimation key={step} variant="fadeUp" delay={i * 0.1}>
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-[#F5B800] text-[#0A1628] font-extrabold text-lg flex items-center justify-center shadow-[0_0_20px_rgba(245,184,0,0.3)] z-10 relative">
                    {step}
                  </div>
                  <h4 className="text-white font-bold text-sm">{title}</h4>
                  <p className="text-[#F7F9FC]/55 text-xs leading-relaxed">{desc}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
