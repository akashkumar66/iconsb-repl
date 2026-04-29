import { ArrowRight, Phone, Calendar, Zap } from 'lucide-react'
import ScrollAnimation from '../ui/ScrollAnimation'
import { motion } from 'framer-motion'

export default function CTASection() {
  return (
    <section id="enroll" className="bg-[#162235] py-20 md:py-28 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#F5B800]/8 via-transparent to-blue-500/5" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F5B800]/6 rounded-full blur-3xl" />
      </div>
      {/* Top border glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F5B800]/50 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollAnimation variant="fadeUp" className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#F5B800]/10 border border-[#F5B800]/30 rounded-full px-5 py-2 mb-8">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-2 h-2 rounded-full bg-[#F5B800]"
            />
            <span className="text-[#F5B800] text-sm font-semibold">New Batch Starting Soon — Limited Seats</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Your AI Marketing Career{' '}
            <span className="gradient-text">Starts Here.</span>
          </h2>

          <p className="text-[#F7F9FC]/65 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Join 500+ professionals who launched high-growth careers with IconsBase.
            Book your free demo class today — no commitment required.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-12 w-full sm:w-auto">
            <a
              href="#demo"
              className="btn-primary flex items-center justify-center gap-2 text-sm md:text-base px-6 py-3.5 md:px-8 md:py-4 w-full sm:w-auto"
            >
              <Calendar className="w-5 h-5" />
              Book Free Demo Class
            </a>
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 text-[#F7F9FC]/70 hover:text-white font-medium text-sm md:text-base transition-colors border border-white/15 hover:border-white/30 rounded-full px-6 py-3.5 md:py-4 w-full sm:w-auto"
            >
              <Phone className="w-4 h-4 md:w-5 md:h-5 text-[#F5B800]" />
              Call Us: +91 98765 43210
            </a>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
            {[
              { icon: '🛡️', text: 'Job Guarantee or Full Refund' },
              { icon: '💸', text: '0% Interest EMI Available' },
              { icon: '⭐', text: '4.9/5 Student Rating' },
            ].map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center justify-center gap-2.5 bg-white/5 border border-white/8 rounded-xl px-4 py-3"
              >
                <span className="text-xl">{icon}</span>
                <span className="text-[#F7F9FC]/75 text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </ScrollAnimation>
      </div>

      {/* Bottom border glow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F5B800]/30 to-transparent" />
    </section>
  )
}
