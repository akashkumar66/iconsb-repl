import { Link } from 'react-router-dom'
import { Zap, Instagram, Linkedin, Youtube, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react'

import logo from '../../logo.png'

const footerLinks = {
  'Quick Links': [
    { label: 'Home', path: '/' },
    { label: 'Our Journey', path: '/journey' },
    { label: 'Placements', path: '/placements' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ],
  'Programs': [
    { label: 'AI + Digital Marketing', path: '/#program' },
    { label: 'Merit Batch (Super 30)', path: '/#merit' },
    { label: 'Paid Internship', path: '/placements' },
    { label: 'Agency Day Model', path: '/journey' },
    { label: 'Job Guarantee', path: '/placements' },
  ],
  'Resources': [
    { label: 'Free Demo Class', path: '/#demo' },
    { label: 'Student Testimonials', path: '/#testimonials' },
    { label: 'Curriculum Overview', path: '/journey' },
    { label: 'Mentor Profiles', path: '/about' },
    { label: 'FAQs', path: '/#faq' },
  ],
}

const socialLinks = [
  { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com' },
  { icon: Youtube, label: 'YouTube', href: 'https://youtube.com' },
  { icon: Twitter, label: 'Twitter', href: 'https://twitter.com' },
]

export default function Footer() {
  return (
    <footer className="bg-[#031936] relative overflow-hidden">
      {/* Glow Blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F5B800]/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#F5B800]/3 rounded-full blur-3xl pointer-events-none" />

      {/* CTA Banner */}
      <div className="border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-gradient-to-r from-[#F5B800]/10 via-[#162235] to-[#F5B800]/10 rounded-2xl p-8 md:p-12 border border-[#F5B800]/20 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                Ready to Launch Your <span className="gradient-text">AI Marketing Career?</span>
              </h3>
              <p className="text-[#F7F9FC]/70 text-base">
                Join India's most innovative digital marketing programme. Limited seats available.
              </p>
            </div>
            <a href="#demo" className="btn-primary whitespace-nowrap flex items-center gap-2 text-sm">
              Book Free Demo <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <img src={logo} alt="IconsBase" className="h-10 w-auto" />
            </Link>
            <p className="text-[#F7F9FC]/60 text-sm leading-relaxed mb-6 max-w-xs">
              India's first hybrid AI + Digital Marketing Programme. Learn from 20+ years agency experts with real-world agency experience.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-3 text-sm text-[#F7F9FC]/60">
                <MapPin className="w-4 h-4 text-[#F5B800] mt-0.5 flex-shrink-0" />
                <span>Sector 63, Noida, Uttar Pradesh, India 201301</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#F7F9FC]/60">
                <Phone className="w-4 h-4 text-[#F5B800] flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#F7F9FC]/60">
                <Mail className="w-4 h-4 text-[#F5B800] flex-shrink-0" />
                <span>hello@iconsbase.com</span>
              </div>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-[#F7F9FC]/60 hover:bg-[#F5B800]/10 hover:border-[#F5B800]/30 hover:text-[#F5B800] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white font-semibold text-sm mb-5 uppercase tracking-wider">{heading}</h4>
              <ul className="space-y-3">
                {links.map(({ label, path }) => (
                  <li key={label}>
                    <Link
                      to={path}
                      className="text-[#F7F9FC]/55 text-sm hover:text-[#F5B800] transition-colors duration-200 flex items-center gap-1.5 group"
                    >
                      <span className="w-0 h-px bg-[#F5B800] group-hover:w-3 transition-all duration-300" />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-3">
          <p className="text-[#F7F9FC]/40 text-xs text-center md:text-left">
            © {new Date().getFullYear()} IconsBase. All rights reserved.
          </p>
          <div className="flex flex-col md:flex-row items-center gap-4 text-xs text-[#F7F9FC]/40">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4">
              <a href="#" className="hover:text-[#F5B800] transition-colors">Privacy Policy</a>
              <span>·</span>
              <a href="#" className="hover:text-[#F5B800] transition-colors">Terms of Service</a>
              <span>·</span>
              <a href="#" className="hover:text-[#F5B800] transition-colors">Refund Policy</a>
            </div>

            {/* Credit Section */}
            <div className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 border border-white/30 bg-white/10 shadow-sm hover:shadow-md hover:bg-white/15 transition-all duration-300 md:ml-2">
              <a
                href="https://fabulousmedia.in"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="FabulousMedia"
              >
                <img
                  src="https://play.fabulousmedia.in/sitecredit/images/fabulousmedia.svg"
                  alt="FabulousMedia"
                  className="h-3 w-auto opacity-75 group-hover:opacity-100 invert"
                  loading="lazy"
                  width="80"
                  height="12"
                />
              </a>
              <div className="h-3 w-px bg-white/30 transition-colors duration-300"></div>
              <a
                href="https://gocommercially.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                aria-label="GoCommercially"
              >
                <img
                  src="https://play.fabulousmedia.in/sitecredit/images/gocommercially.svg"
                  alt="GoCommercially"
                  className="h-3 w-auto opacity-75 group-hover:opacity-100 invert"
                  loading="lazy"
                  width="80"
                  height="12"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
