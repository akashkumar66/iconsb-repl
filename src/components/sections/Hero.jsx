import { motion } from 'framer-motion'
import { ArrowRight, Play, Star, Users, Award, TrendingUp, Sparkles, CheckCircle } from 'lucide-react'

const stats = [
  { value: '500+', label: 'Students Placed', icon: Users },
  { value: '95%', label: 'Placement Rate', icon: TrendingUp },
  { value: '20+', label: 'Years Expertise', icon: Award },
  { value: '4.9★', label: 'Student Rating', icon: Star },
]

const badges = [
  '✦ India\'s #1 AI Marketing Institute',
  '✦ Paid Internship Guaranteed',
  '✦ Agency-Day Model',
  '✦ Job Guarantee',
  '✦ Super 30 Merit Batch',
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full overflow-hidden bg-[#0A1628] pt-32 pb-16 md:pt-40 md:pb-20 lg:min-h-[100dvh] lg:flex lg:flex-col lg:justify-center"
    >
      {/* AI Background Image */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-15 mix-blend-luminosity"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      {/* Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A1628]/80 via-[#0A1628]/50 to-[#0A1628] pointer-events-none" />

      {/* Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#F5B800]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F5B800]/3 rounded-full blur-3xl" />
      </div>

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(245,184,0,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(245,184,0,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-6 md:py-8">
        {/* Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-[#F5B800]/10 border border-[#F5B800]/30 rounded-full px-4 py-1.5 md:px-5 mb-6 md:mb-8"
        >
          <Sparkles className="w-4 h-4 text-[#F5B800] flex-shrink-0" />
          <span className="text-[#F5B800] text-xs md:text-sm font-semibold tracking-wide">
            India's First Hybrid AI + Digital Marketing Programme
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-4 md:mb-6"
        >
          Launch Your Career in{' '}
          <span className="gradient-text">AI Marketing</span>
          <br />
          <span className="text-white">with a </span>
          <span className="relative inline-block mt-1 md:mt-0">
            <span className="gradient-text">Job Guarantee</span>
            <motion.span
              className="absolute bottom-1 left-0 h-1 bg-gradient-to-r from-[#F5B800] to-[#FFD700] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ delay: 0.9, duration: 0.8 }}
            />
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-[#F7F9FC]/70 text-base md:text-xl max-w-3xl mx-auto mb-8 md:mb-10 leading-relaxed px-2"
        >
          Learn from 20+ years agency experts. Get a paid internship, real agency experience,
          and a confirmed job offer — or your money back.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-10 md:mb-14 w-full sm:w-auto"
        >
          <a
            id="demo"
            href="#about-program"
            className="btn-primary flex items-center justify-center gap-2 text-sm md:text-base w-full sm:w-auto"
          >
            Book Free Demo Class <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#about-program"
            className="flex items-center justify-center gap-2.5 text-[#F7F9FC]/70 hover:text-white font-medium text-sm md:text-base transition-colors group w-full sm:w-auto mt-2 sm:mt-0"
          >
            <div className="w-11 h-11 rounded-full border border-[#F5B800]/40 bg-[#F5B800]/10 flex items-center justify-center group-hover:bg-[#F5B800]/20 group-hover:border-[#F5B800]/60 transition-all">
              <Play className="w-4 h-4 text-[#F5B800] ml-0.5" fill="currentColor" />
            </div>
            Watch Program Overview
          </a>
        </motion.div>

        {/* Scrolling Badge Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="overflow-hidden mb-14 mask-gradient-x"
        >
          <div className="animate-marquee-scroll">
            {[...badges, ...badges].map((badge, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 mx-4 text-[#F5B800]/80 text-sm font-medium whitespace-nowrap"
              >
                {badge}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map(({ value, label, icon: Icon }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
              className="glass-effect p-4 rounded-2xl flex flex-col items-center gap-2 hover:border-[#F5B800]/30 transition-all duration-300"
            >
              <div className="w-9 h-9 rounded-lg bg-[#F5B800]/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-[#F5B800]" />
              </div>
              <div className="text-2xl font-extrabold text-white">{value}</div>
              <div className="text-[#F7F9FC]/60 text-xs text-center">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {['No prior experience needed', 'Flexible batch timings', 'EMI options available'].map((item) => (
            <div key={item} className="flex items-center gap-1.5 text-sm text-[#F7F9FC]/60">
              <CheckCircle className="w-4 h-4 text-[#F5B800]" />
              {item}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A1628] to-transparent pointer-events-none" />
    </section>
  )
}
