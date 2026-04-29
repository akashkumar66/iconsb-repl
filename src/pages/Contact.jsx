import { useState } from 'react'
import ScrollAnimation from '../components/ui/ScrollAnimation'
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  { icon: Phone, label: 'Call Us', value: '+91 98765 43210', sub: 'Mon–Sat, 9 AM – 7 PM', href: 'tel:+919876543210' },
  { icon: Mail, label: 'Email Us', value: 'hello@iconsbase.com', sub: 'We reply within 24 hours', href: 'mailto:hello@iconsbase.com' },
  { icon: MapPin, label: 'Visit Us', value: 'Sector 63, Noida', sub: 'Uttar Pradesh, India 201301', href: '#' },
  { icon: Clock, label: 'Office Hours', value: 'Mon–Sat: 9 AM – 7 PM', sub: 'Sunday: 10 AM – 4 PM', href: '#' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', message: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="bg-[#0A1628] py-24 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F5B800]/4 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <ScrollAnimation variant="fadeUp">
            <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              Get In Touch
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
              Let's Talk About <br />
              <span className="gradient-text">Your Career</span>
            </h1>
            <p className="text-[#F7F9FC]/65 text-lg leading-relaxed">
              Have questions about the programme, fees, or placements? Our counsellors are here to
              help you find the right path — with zero pressure and full transparency.
            </p>
          </ScrollAnimation>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="bg-[#162235] py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {contactInfo.map(({ icon: Icon, label, value, sub, href }, i) => (
              <ScrollAnimation key={label} variant="scaleUp" delay={i * 0.08}>
                <a
                  href={href}
                  className="card-hover block bg-[#0A1628]/60 border border-white/8 hover:border-[#F5B800]/30 rounded-2xl p-5 text-center group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F5B800]/10 border border-[#F5B800]/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#F5B800]/20 transition-all">
                    <Icon className="w-5 h-5 text-[#F5B800]" />
                  </div>
                  <p className="text-[#F7F9FC]/50 text-xs mb-1">{label}</p>
                  <p className="text-white font-semibold text-sm">{value}</p>
                  <p className="text-[#F7F9FC]/40 text-xs mt-1">{sub}</p>
                </a>
              </ScrollAnimation>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <ScrollAnimation variant="slideLeft">
              <div className="bg-[#0A1628]/60 border border-white/8 rounded-2xl p-8">
                <h2 className="text-2xl font-bold text-white mb-2">Send Us a Message</h2>
                <p className="text-[#F7F9FC]/55 text-sm mb-8">Fill in the form and a counsellor will reach out within 24 hours.</p>

                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                    <h3 className="text-white font-bold text-xl mb-2">Message Received!</h3>
                    <p className="text-[#F7F9FC]/65 text-sm">Our counsellor will reach out within 24 hours. Check your email!</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#F7F9FC]/65 text-xs font-medium mb-1.5">Full Name *</label>
                        <input
                          name="name" value={form.name} onChange={handleChange} required
                          className="w-full bg-[#162235] border border-white/10 focus:border-[#F5B800]/50 rounded-xl px-4 py-3 text-white text-sm placeholder-[#F7F9FC]/30 outline-none transition-all"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label className="block text-[#F7F9FC]/65 text-xs font-medium mb-1.5">Phone Number *</label>
                        <input
                          name="phone" value={form.phone} onChange={handleChange} required type="tel"
                          className="w-full bg-[#162235] border border-white/10 focus:border-[#F5B800]/50 rounded-xl px-4 py-3 text-white text-sm placeholder-[#F7F9FC]/30 outline-none transition-all"
                          placeholder="+91 98765 43210"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[#F7F9FC]/65 text-xs font-medium mb-1.5">Email Address *</label>
                      <input
                        name="email" value={form.email} onChange={handleChange} required type="email"
                        className="w-full bg-[#162235] border border-white/10 focus:border-[#F5B800]/50 rounded-xl px-4 py-3 text-white text-sm placeholder-[#F7F9FC]/30 outline-none transition-all"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-[#F7F9FC]/65 text-xs font-medium mb-1.5">I'm interested in</label>
                      <select
                        name="course" value={form.course} onChange={handleChange}
                        className="w-full bg-[#162235] border border-white/10 focus:border-[#F5B800]/50 rounded-xl px-4 py-3 text-white text-sm outline-none transition-all appearance-none"
                      >
                        <option value="">Select a programme...</option>
                        <option>AI + Digital Marketing (Weekday)</option>
                        <option>AI + Digital Marketing (Weekend)</option>
                        <option>Super 30 Merit Batch</option>
                        <option>Corporate Training</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[#F7F9FC]/65 text-xs font-medium mb-1.5">Your Message</label>
                      <textarea
                        name="message" value={form.message} onChange={handleChange} rows={4}
                        className="w-full bg-[#162235] border border-white/10 focus:border-[#F5B800]/50 rounded-xl px-4 py-3 text-white text-sm placeholder-[#F7F9FC]/30 outline-none transition-all resize-none"
                        placeholder="Tell us about your background, goals, or any questions..."
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 py-3.5">
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </ScrollAnimation>

            {/* Info Panel */}
            <ScrollAnimation variant="slideRight" delay={0.1}>
              <div className="flex flex-col gap-6 h-full">
                <div className="bg-[#0A1628]/60 border border-white/8 rounded-2xl p-8 flex-1">
                  <h3 className="text-xl font-bold text-white mb-6">Why Talk to Us?</h3>
                  <div className="space-y-4">
                    {[
                      { emoji: '🎯', title: 'No Pressure Counselling', desc: 'We assess your background and goals honestly. If we\'re not the right fit, we\'ll tell you.' },
                      { emoji: '💡', title: 'Career Roadmap Session', desc: 'Every consultation includes a free 20-min career roadmap session with a senior counsellor.' },
                      { emoji: '💸', title: 'Transparent Fee Discussion', desc: 'We\'ll walk you through all fee options, EMI plans, and scholarship eligibility openly.' },
                      { emoji: '📋', title: 'Batch Eligibility Check', desc: 'Find out which batch and schedule works best for your current commitments.' },
                    ].map(({ emoji, title, desc }) => (
                      <div key={title} className="flex items-start gap-4 p-4 rounded-xl bg-white/3 border border-white/5">
                        <span className="text-2xl flex-shrink-0">{emoji}</span>
                        <div>
                          <h4 className="text-white font-semibold text-sm">{title}</h4>
                          <p className="text-[#F7F9FC]/55 text-xs mt-1 leading-relaxed">{desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-green-500/10 border border-green-500/25 hover:bg-green-500/15 hover:border-green-500/40 rounded-2xl p-5 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-500 flex items-center justify-center flex-shrink-0 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Chat on WhatsApp</p>
                    <p className="text-[#F7F9FC]/55 text-xs">Instant reply during office hours</p>
                  </div>
                  <Send className="w-4 h-4 text-green-400 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </ScrollAnimation>
          </div>
        </div>
      </section>
    </main>
  )
}
