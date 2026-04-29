import { Linkedin, Award, Star } from 'lucide-react'
import ScrollAnimation from '../ui/ScrollAnimation'

const mentors = [
  {
    name: 'Rajiv Anand',
    title: 'Founder & Lead Mentor',
    bio: '22 years in digital marketing. Ex-VP at a top-5 digital agency. Built campaigns for 100+ national brands. Personally trains every batch at IconsBase.',
    expertise: ['SEO Strategy', 'Paid Media', 'Growth Hacking', 'Brand Strategy'],
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
    linkedin: '#',
    rating: '4.9',
    students: '2,000+',
  },
  {
    name: 'Priya Sharma',
    title: 'Head of AI & Content Strategy',
    bio: '14 years experience building content teams for global brands. Pioneer in AI-assisted marketing workflows. Keynote speaker at DigiMark India 2023.',
    expertise: ['AI Copywriting', 'Content Strategy', 'Social Media', 'Email Marketing'],
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80',
    linkedin: '#',
    rating: '4.8',
    students: '1,500+',
  },
  {
    name: 'Arjun Mehta',
    title: 'Performance Marketing Expert',
    bio: 'Managed ₹50Cr+ in ad spend across Google, Meta, and Amazon. Former agency head at Dentsu Digital. Specializes in ROI-driven campaign architecture.',
    expertise: ['Google Ads', 'Meta Ads', 'E-commerce Marketing', 'Analytics'],
    img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    linkedin: '#',
    rating: '4.9',
    students: '1,200+',
  },
]

export default function Mentors() {
  return (
    <section id="mentors" className="bg-[#0A1628] py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#F5B800]/4 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollAnimation variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Your Mentors
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
            Learn from <span className="gradient-text">Industry Legends</span>
          </h2>
          <p className="text-[#F7F9FC]/65 text-lg max-w-2xl mx-auto leading-relaxed">
            Not just teachers — active practitioners running real campaigns, building real brands,
            and sharing exactly what works in today's AI-driven marketing landscape.
          </p>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mentors.map(({ name, title, bio, expertise, img, linkedin, rating, students }, i) => (
            <ScrollAnimation key={name} variant="fadeUp" delay={i * 0.12}>
              <div className="group card-hover h-full bg-[#162235] border border-white/8 hover:border-[#F5B800]/30 rounded-2xl overflow-hidden flex flex-col">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={img}
                    alt={name}
                    className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#162235] via-transparent to-transparent" />
                  {/* Overlay stats */}
                  <div className="absolute bottom-3 left-3 flex gap-2">
                    <span className="flex items-center gap-1 bg-[#F5B800] text-[#0A1628] text-xs font-bold px-2.5 py-1 rounded-full">
                      <Star className="w-3 h-3" fill="currentColor" /> {rating}
                    </span>
                    <span className="bg-white/15 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full border border-white/20">
                      {students} trained
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <div>
                    <h3 className="text-white font-bold text-xl">{name}</h3>
                    <p className="text-[#F5B800] text-sm font-medium mt-0.5">{title}</p>
                  </div>
                  <p className="text-[#F7F9FC]/60 text-sm leading-relaxed flex-1">{bio}</p>

                  {/* Expertise Tags */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {expertise.map((tag) => (
                      <span key={tag} className="bg-[#F5B800]/10 border border-[#F5B800]/20 text-[#F5B800] text-xs px-2.5 py-0.5 rounded-full font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 flex items-center gap-2 text-sm text-[#F7F9FC]/60 hover:text-[#F5B800] transition-colors group/link"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span className="group-hover/link:underline">View LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollAnimation variant="fadeUp" delay={0.2} className="text-center mt-14">
          <div className="inline-flex items-center gap-3 bg-[#162235] border border-white/10 rounded-2xl px-8 py-5">
            <Award className="w-6 h-6 text-[#F5B800]" />
            <p className="text-[#F7F9FC]/80 text-sm">
              Combined <span className="text-white font-semibold">55+ years</span> of real-world agency experience teaching you directly.
            </p>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
