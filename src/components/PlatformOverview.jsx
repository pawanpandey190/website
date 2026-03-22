import { motion } from 'framer-motion'
import { platform } from '../lib/content'
import { useTheme } from '../context/ThemeContext'

// dot: [darkColor, lightColor] — light pastels work on dark bg, saturated on light bg
const layerColors = {
  purple: { border: '#6D28D9', bg: 'rgba(109,40,217,0.08)', dot: ['#8B5CF6', '#6D28D9'] },
  gold:   { border: '#F59E0B', bg: 'rgba(245,158,11,0.08)', dot: ['#FCD34D', '#B45309'] },
  cyan:   { border: '#0891B2', bg: 'rgba(8,145,178,0.08)',  dot: ['#22D3EE', '#0369A1'] },
  teal:   { border: '#059669', bg: 'rgba(5,150,105,0.08)',  dot: ['#34D399', '#047857'] },
  blue:   { border: '#3B82F6', bg: 'rgba(59,130,246,0.08)', dot: ['#60A5FA', '#1D4ED8'] },
}

export default function PlatformOverview() {
  const { isDark } = useTheme()
  return (
    <section id="platform" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-eyebrow">{platform.eyebrow}</span>
          <h2 className="section-heading max-w-2xl mx-auto mb-4">{platform.heading}</h2>
          <p className="section-subtext max-w-xl mx-auto">{platform.subtext}</p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-3">
          {platform.layers.map((layer, i) => {
            const c = layerColors[layer.color]
            const dot = isDark ? c.dot[0] : c.dot[1]
            return (
              <motion.div
                key={i}
                className="rounded-xl p-5 border flex flex-col sm:flex-row sm:items-center gap-4"
                style={{
                  borderColor: `${c.border}30`,
                  background: c.bg,
                  paddingLeft: `${20 + i * 16}px`,
                  boxShadow: `0 2px 16px rgba(0,0,0,0.2), 0 0 24px ${c.border}08`,
                }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ x: 4, transition: { duration: 0.2 } }}
              >
                {/* Layer label */}
                <div className="sm:w-52 flex-shrink-0">
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: dot, boxShadow: `0 0 6px ${dot}` }}
                    />
                    <span className="text-sm font-bold" style={{ color: dot }}>
                      {layer.name}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-g400 text-sm leading-relaxed flex-1">{layer.desc}</p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 sm:justify-end flex-shrink-0 sm:w-64">
                  {layer.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-medium px-2 py-0.5 rounded"
                      style={{
                        color: dot,
                        background: `${c.border}15`,
                        border: `1px solid ${c.border}25`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom note */}
        <motion.p
          className="text-center text-g500 text-sm mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          Built on Next.js 16 · React 19 · PostgreSQL + pgvector · Vercel AI SDK 6.0 · MCP SDK 1.22
        </motion.p>
      </div>
    </section>
  )
}
