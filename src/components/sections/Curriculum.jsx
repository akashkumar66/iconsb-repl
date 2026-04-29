import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import ScrollAnimation from '../ui/ScrollAnimation'

const modules = [
  {
    week: 'Week 1–2',
    title: 'Digital Marketing Foundations + AI Onboarding',
    topics: ['Digital marketing ecosystem overview', 'Setting up AI tools: ChatGPT, Gemini, Perplexity', 'Understanding buyer journeys & funnels', 'Google Analytics 4 setup & dashboard basics'],
    tag: 'Foundation',
  },
  {
    week: 'Week 3–4',
    title: 'SEO Mastery — Organic Growth Engine',
    topics: ['Keyword research with AI (SEMrush + Ahrefs)', 'On-page & technical SEO audits', 'AI-assisted content creation for rankings', 'Link building strategies that work in 2025'],
    tag: 'SEO',
  },
  {
    week: 'Week 5–6',
    title: 'Paid Advertising — Google & Meta Ads',
    topics: ['Google Search, Display & Performance Max campaigns', 'Meta Ads: Facebook & Instagram full funnel', 'Audience targeting & retargeting strategies', 'Budget optimization & ROAS scaling'],
    tag: 'Performance',
  },
  {
    week: 'Week 7–8',
    title: 'Social Media & Content Marketing',
    topics: ['Content strategy & editorial calendars', 'Short-form video (Reels/Shorts) production with AI', 'Community building & influencer collaborations', 'Social listening & brand monitoring tools'],
    tag: 'Social',
  },
  {
    week: 'Week 9–10',
    title: 'Email, WhatsApp & Marketing Automation',
    topics: ['Email sequences & drip campaign architecture', 'WhatsApp Business API for marketing', 'CRM setup: HubSpot, Zoho & Freshsales', 'Marketing automation flows with AI triggers'],
    tag: 'Automation',
  },
  {
    week: 'Week 11–12',
    title: 'Agency Day Projects + Portfolio Building',
    topics: ['Live campaign management for real clients', 'Reporting dashboards & client presentations', 'Portfolio documentation & case study writing', 'Mock interviews & offer letter preparation'],
    tag: 'Agency',
  },
]

const tagColors = {
  Foundation: 'bg-blue-500/15 text-blue-400 border-blue-500/25',
  SEO: 'bg-green-500/15 text-green-400 border-green-500/25',
  Performance: 'bg-[#F5B800]/15 text-[#F5B800] border-[#F5B800]/25',
  Social: 'bg-purple-500/15 text-purple-400 border-purple-500/25',
  Automation: 'bg-pink-500/15 text-pink-400 border-pink-500/25',
  Agency: 'bg-orange-500/15 text-orange-400 border-orange-500/25',
}

function AccordionItem({ module, isOpen, onToggle }) {
  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? 'border-[#F5B800]/40 bg-[#162235]' : 'border-white/8 bg-[#0A1628]/60 hover:border-white/15'}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
      >
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border whitespace-nowrap ${tagColors[module.tag]}`}>
            {module.tag}
          </span>
          <div className="min-w-0">
            <p className="text-[#F5B800]/80 text-xs font-medium mb-0.5">{module.week}</p>
            <h4 className="text-white font-semibold text-sm md:text-base truncate">{module.title}</h4>
          </div>
        </div>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.3 }} className="flex-shrink-0">
          <ChevronDown className="w-5 h-5 text-[#F5B800]" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-5 pb-5 pt-1 border-t border-white/5">
              <ul className="space-y-2.5">
                {module.topics.map((topic) => (
                  <li key={topic} className="flex items-start gap-3 text-sm text-[#F7F9FC]/70">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5B800] mt-2 flex-shrink-0" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Curriculum() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="curriculum" className="bg-[#162235] py-20 md:py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#F5B800]/3 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollAnimation variant="fadeUp" className="text-center mb-14">
          <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Curriculum
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
            12-Week <span className="gradient-text">Intensive Programme</span>
          </h2>
          <p className="text-[#F7F9FC]/65 text-lg max-w-xl mx-auto">
            A comprehensive, practitioner-built syllabus updated quarterly to include the latest AI tools and platform changes.
          </p>
        </ScrollAnimation>

        <div className="space-y-3">
          {modules.map((module, i) => (
            <ScrollAnimation key={module.week} variant="fadeUp" delay={i * 0.06}>
              <AccordionItem
                module={module}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation variant="fadeUp" delay={0.2} className="text-center mt-12">
          <a href="/journey" className="btn-primary inline-flex items-center gap-2 text-sm">
            View Full Curriculum →
          </a>
        </ScrollAnimation>
      </div>
    </section>
  )
}
