import ScrollAnimation from '../components/ui/ScrollAnimation'
import PlacementsSection from '../components/sections/PlacementsSection'
import CTASection from '../components/sections/CTASection'
import { CheckCircle, ArrowRight, Shield, Clock, DollarSign } from 'lucide-react'

const guaranteePoints = [
  'Complete all 12 modules and assignments',
  'Attend minimum 80% of live sessions',
  'Submit all agency-day project reports',
  'Participate in all mock interview rounds',
  'Actively apply to our hiring partner network',
]

const hiringPartners = [
  { name: 'Dentsu', sector: 'Agency' },
  { name: 'Ogilvy', sector: 'Agency' },
  { name: 'WPP India', sector: 'Agency' },
  { name: 'iProspect', sector: 'Agency' },
  { name: 'BCWebWise', sector: 'Agency' },
  { name: 'Swiggy', sector: 'Product' },
  { name: 'Zepto', sector: 'Product' },
  { name: 'Razorpay', sector: 'Fintech' },
  { name: 'Lenskart', sector: 'D2C' },
  { name: 'Nykaa', sector: 'D2C' },
  { name: 'Boat', sector: 'D2C' },
  { name: 'Unilever India', sector: 'FMCG' },
]

export default function Placements() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-24 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-[#F5B800]/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollAnimation variant="fadeUp">
            <span className="inline-block bg-green-500/10 border border-green-500/25 text-green-400 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Placements & Career Support
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              We Don't Stop Until<br />
              <span className="gradient-text">You're Hired.</span>
            </h1>
            <p className="text-[#F7F9FC]/65 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Our job guarantee isn't a marketing gimmick. It's a signed commitment. 
              You complete the programme, we get you placed — or we refund every rupee.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Job Guarantee Details */}
      <section className="bg-[#162235] py-20 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation variant="slideLeft">
              <div>
                <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
                  The Job Guarantee
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                  100% Placement Guarantee — <span className="gradient-text">In Writing</span>
                </h2>
                <p className="text-[#F7F9FC]/65 text-base leading-relaxed mb-8">
                  If you fulfil all programme requirements and still don't land a job within 6 months
                  of graduation, we return 100% of your programme fee. No fine print. No hidden clauses.
                </p>
                <div className="space-y-3">
                  {guaranteePoints.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-[#F7F9FC]/75 text-sm">{point}</span>
                    </div>
                  ))}
                </div>
                <a href="#enroll" className="btn-primary inline-flex items-center gap-2 text-sm mt-8">
                  Enroll with Guarantee <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </ScrollAnimation>

            <ScrollAnimation variant="slideRight" delay={0.1}>
              <div className="grid grid-cols-1 gap-5">
                {[
                  { icon: Shield, title: 'Signed Agreement', desc: 'A legal placement guarantee document signed at the time of enrollment. Not just a verbal promise.', color: 'text-green-400 bg-green-500/10 border-green-500/20' },
                  { icon: Clock, title: '6-Month Support Window', desc: 'We continue sending referrals, conducting interviews, and refining your profile for 6 months post-graduation.', color: 'text-blue-400 bg-blue-500/10 border-blue-500/20' },
                  { icon: DollarSign, title: 'Full Refund Policy', desc: 'Not placed in 6 months? We wire 100% of your programme fee back within 30 days. Zero deductions.', color: 'text-[#F5B800] bg-[#F5B800]/10 border-[#F5B800]/20' },
                ].map(({ icon: Icon, title, desc, color }) => (
                  <div key={title} className={`p-5 rounded-xl border flex items-start gap-4 ${color.split(' ').slice(1).join(' ')}`}>
                    <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0`}>
                      <Icon className={`w-5 h-5 ${color.split(' ')[0]}`} />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">{title}</h4>
                      <p className="text-[#F7F9FC]/60 text-xs leading-relaxed">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>

      {/* Hiring Partners */}
      <section className="bg-[#0A1628] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollAnimation variant="fadeUp" className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              200+ <span className="gradient-text">Hiring Partners</span>
            </h2>
            <p className="text-[#F7F9FC]/60 max-w-xl mx-auto">
              From boutique digital agencies to India's fastest-growing startups and global brands.
            </p>
          </ScrollAnimation>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {hiringPartners.map(({ name, sector }, i) => (
              <ScrollAnimation key={name} variant="fadeUp" delay={i * 0.06}>
                <div className="card-hover bg-[#162235] border border-white/8 hover:border-[#F5B800]/25 rounded-xl p-4 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#F5B800]/10 border border-[#F5B800]/20 flex items-center justify-center mx-auto mb-3">
                    <span className="text-[#F5B800] font-black text-lg">{name[0]}</span>
                  </div>
                  <p className="text-white font-semibold text-sm">{name}</p>
                  <p className="text-[#F7F9FC]/45 text-xs mt-0.5">{sector}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      <PlacementsSection />
      <CTASection />
    </main>
  )
}
