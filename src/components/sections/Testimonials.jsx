import { Star, Quote } from 'lucide-react'
import ScrollAnimation from '../ui/ScrollAnimation'
import { motion } from 'framer-motion'

const testimonials = [
  {
    name: 'Aanya Kapoor',
    role: 'Digital Marketing Manager @ Razorpay',
    img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80',
    review: 'IconsBase transformed my career. The Agency Day model is unlike any other course — I was running real client campaigns by week 3. Got my offer letter before the course even ended!',
    rating: 5,
    tag: 'Placed in 6 weeks',
  },
  {
    name: 'Rohan Singhania',
    role: 'Growth Lead @ Zepto',
    img: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=200&q=80',
    review: "The AI tools training alone is worth 10x the fee. I now automate 70% of my SEO workflows using tools I learned at IconsBase. My productivity tripled within a month of joining.",
    rating: 5,
    tag: '3x Productivity',
  },
  {
    name: 'Sneha Reddy',
    role: 'Performance Marketer @ Swiggy',
    img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=200&q=80',
    review: "Coming from a non-marketing background, I was nervous. But the structured curriculum and Rajiv Sir's mentorship made it crystal clear. The paid internship helped me build real confidence.",
    rating: 5,
    tag: 'Career Switch',
  },
  {
    name: 'Dev Arora',
    role: 'SEO Specialist @ Nykaa',
    img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80',
    review: 'The Super 30 merit batch was a game-changer for me. I got a partial scholarship, learned from world-class mentors, and landed a ₹8.5LPA role. Best investment of my life.',
    rating: 5,
    tag: 'Merit Batch Scholar',
  },
  {
    name: 'Meera Joshi',
    role: 'Social Media Head @ Boat',
    img: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&q=80',
    review: 'I tried 3 other courses before IconsBase. Nothing comes close. Real projects, real mentors, real placements. The LinkedIn profile makeover alone got me 12 recruiter messages in a week!',
    rating: 5,
    tag: '12 Recruiter DMs',
  },
  {
    name: 'Karan Malhotra',
    role: 'Paid Media Manager @ Lenskart',
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
    review: "Managing ₹50L/month in ad spend within 8 months of the course. The performance marketing module was incredibly detailed. My manager can't believe I've only been in the field a year.",
    rating: 5,
    tag: '₹50L Ad Spend',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#0A1628] py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#F5B800]/4 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollAnimation variant="fadeUp" className="text-center mb-16">
          <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Student Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
            Real Students. <span className="gradient-text">Real Results.</span>
          </h2>
          <p className="text-[#F7F9FC]/65 text-lg max-w-2xl mx-auto">
            Don't take our word for it. Hear from the 500+ professionals who transformed their careers with IconsBase.
          </p>
          {/* Stars */}
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-[#F5B800]" fill="#F5B800" />
            ))}
            <span className="ml-2 text-white font-semibold">4.9/5</span>
            <span className="text-[#F7F9FC]/50 text-sm ml-1">(500+ reviews)</span>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, img, review, rating, tag }, i) => (
            <ScrollAnimation key={name} variant="fadeUp" delay={i * 0.08}>
              <div className="group card-hover h-full bg-[#162235] border border-white/8 hover:border-[#F5B800]/25 rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#F5B800]/0 to-transparent group-hover:via-[#F5B800]/50 transition-all duration-500" />

                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-[#F5B800]/20" />

                {/* Review */}
                <p className="text-[#F7F9FC]/75 text-sm leading-relaxed flex-1 italic">
                  "{review}"
                </p>

                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-[#F5B800]" fill="#F5B800" />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-white/5">
                  <img src={img} alt={name} className="w-10 h-10 rounded-full object-cover ring-2 ring-[#F5B800]/20" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm">{name}</p>
                    <p className="text-[#F7F9FC]/50 text-xs truncate">{role}</p>
                  </div>
                  <span className="bg-[#F5B800]/10 border border-[#F5B800]/20 text-[#F5B800] text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                    {tag}
                  </span>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  )
}
