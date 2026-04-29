import { motion } from 'framer-motion'
import ScrollAnimation from '../ui/ScrollAnimation'

const tools = [
  { name: 'ChatGPT', emoji: '🤖' },
  { name: 'Google Ads', emoji: '📊' },
  { name: 'Meta Ads', emoji: '📱' },
  { name: 'SEMrush', emoji: '🔍' },
  { name: 'Canva AI', emoji: '🎨' },
  { name: 'Ahrefs', emoji: '📈' },
  { name: 'HubSpot', emoji: '🔗' },
  { name: 'Jasper AI', emoji: '✍️' },
  { name: 'Google Analytics', emoji: '📉' },
  { name: 'Surfer SEO', emoji: '🏄' },
  { name: 'MidJourney', emoji: '🖼️' },
  { name: 'Mailchimp', emoji: '📧' },
  { name: 'Zoho CRM', emoji: '💼' },
  { name: 'LinkedIn Ads', emoji: '🔵' },
  { name: 'Hotjar', emoji: '🌡️' },
  { name: 'Copy.ai', emoji: '📝' },
  { name: 'Perplexity', emoji: '🧠' },
  { name: 'Runway ML', emoji: '🎥' },
]

const row1 = tools.slice(0, 9)
const row2 = tools.slice(9)

function MarqueeRow({ items, reverse = false }) {
  return (
    <div className="overflow-hidden py-2">
      <div
        className="flex gap-4"
        style={{
          animation: `marqueeAnim ${reverse ? '20s' : '25s'} linear infinite ${reverse ? 'reverse' : ''}`,
          width: 'max-content',
        }}
      >
        {[...items, ...items].map((tool, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 bg-[#162235] border border-white/8 hover:border-[#F5B800]/30 rounded-xl px-4 py-2.5 transition-all duration-300 cursor-default whitespace-nowrap"
          >
            <span className="text-xl">{tool.emoji}</span>
            <span className="text-[#F7F9FC]/75 text-sm font-medium">{tool.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ToolsSection() {
  return (
    <section id="tools" className="bg-[#0A1628] py-16 md:py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollAnimation variant="fadeUp" className="text-center mb-10">
          <span className="inline-block bg-[#F5B800]/10 border border-[#F5B800]/25 text-[#F5B800] text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Tools You'll Master
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
            50+ Industry Tools. <span className="gradient-text">One Programme.</span>
          </h2>
          <p className="text-[#F7F9FC]/60 max-w-xl mx-auto text-base">
            Train with the exact same tools used at top agencies and Fortune 500 marketing teams.
          </p>
        </ScrollAnimation>

        <div className="space-y-4 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <MarqueeRow items={row1} />
          <MarqueeRow items={row2} reverse />
        </div>
      </div>
    </section>
  )
}
