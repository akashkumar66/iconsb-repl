import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import ScrollAnimation from '../ui/ScrollAnimation'

const faqs = [
  {
    q: 'Do I need prior marketing experience to join?',
    a: 'No prior experience is needed! The programme starts from absolute fundamentals and progresses to advanced strategies. We have students from engineering, commerce, arts, and every background imaginable.',
  },
  {
    q: 'What exactly is the "Job Guarantee" — how does it work?',
    a: 'Upon successful completion of all modules, assignments, and agency-day projects, if you don\'t receive a job offer within 6 months of graduation, we return 100% of your programme fee. The guarantee is backed by a written agreement signed at enrollment.',
  },
  {
    q: 'How does the Paid Internship work?',
    a: 'Starting from Week 7 (Agency Day phase), you are placed with one of our partner agencies where you work on real client accounts. You receive a monthly stipend of ₹5,000–₹15,000 depending on the agency and your performance.',
  },
  {
    q: 'What is the Merit Batch (Super 30)?',
    a: 'The Super 30 batch is our scholarship programme for exceptional candidates. We select 30 merit scholars each cohort based on an aptitude test and interview. Scholars receive 25–100% fee waiver based on their merit rank.',
  },
  {
    q: 'What is the programme duration and batch timing?',
    a: 'The core programme is 12 weeks (3 months), followed by the internship phase of 2–3 months. We offer morning (8–10 AM), evening (6–9 PM), and weekend batches to accommodate working professionals and college students.',
  },
  {
    q: 'What AI tools will I learn?',
    a: 'ChatGPT-4, Google Gemini, Claude, Perplexity, MidJourney, DALL-E, Runway ML, Jasper AI, Copy.ai, Surfer SEO, SEMrush AI, and 40+ more tools that are actively used in top agencies today.',
  },
  {
    q: 'Is there an EMI or instalment payment option?',
    a: 'Yes! We offer 0% interest EMI plans for 3, 6, or 12 months through our banking partners. You can also use deferred payment (pay after placement) options for select batches.',
  },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`border rounded-xl transition-all duration-300 ${open ? 'border-[#F5B800]/30 bg-[#F5B800]/5' : 'border-white/8 hover:border-white/15'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
      >
        <span className="text-white font-medium text-sm md:text-base">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
          <ChevronDown className={`w-5 h-5 transition-colors ${open ? 'text-[#F5B800]' : 'text-[#F7F9FC]/40'}`} />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="px-5 pb-5 text-[#F7F9FC]/65 text-sm leading-relaxed border-t border-white/5 pt-4">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-[#0A1628] py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation variant="fadeUp" className="text-center mb-14">
          <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            FAQs
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Got <span className="gradient-text">Questions?</span>
          </h2>
          <p className="text-[#F7F9FC]/65 text-lg">
            Here are the most common questions from students like you.
          </p>
        </ScrollAnimation>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <ScrollAnimation key={i} variant="fadeUp" delay={i * 0.05}>
              <FAQItem {...faq} />
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation variant="fadeUp" delay={0.2} className="text-center mt-12">
          <p className="text-[#F7F9FC]/60 text-sm mb-4">Still have questions?</p>
          <a href="/contact" className="btn-secondary inline-flex items-center gap-2 text-sm">
            Talk to Our Counsellor →
          </a>
        </ScrollAnimation>
      </div>
    </section>
  )
}
