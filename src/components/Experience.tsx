import { motion } from 'framer-motion'
import { experience } from '../content'
import Reveal from './Reveal'

export default function Experience() {
  return (
    <section id="experience" className="px-6 py-16 max-w-4xl mx-auto">
      <Reveal>
        <div className="flex items-center justify-between mb-8">
          <span className="label-tag">timeline</span>
          <h2 className="section-title">Experience</h2>
        </div>
      </Reveal>

      <div className="relative pl-8">
        <motion.div
          className="absolute left-[5px] top-2 w-px bg-line origin-top"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          style={{ bottom: '0.5rem' }}
          aria-hidden
        />

        <div className="space-y-5">
          {experience.map((e, i) => (
            <Reveal key={e.company} delay={i * 0.1}>
              <div className="relative">
                <span
                  className={`absolute -left-8 top-2 w-[11px] h-[11px] rounded-full border-2 ${
                    e.current ? 'bg-accent border-accent animate-pulse-glow' : 'bg-ink border-line'
                  }`}
                />
                <div className={`card p-5 ${e.current ? 'border-accent/40' : ''}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-white text-sm sm:text-base">
                      {e.role} <span className="text-slate-500 font-normal">· {e.company}</span>
                    </h3>
                    <span className="text-xs text-accent2 whitespace-nowrap">{e.period}</span>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">{e.location}</p>
                  <ul className="space-y-1.5">
                    {e.bullets.map((b) => (
                      <li key={b} className="text-sm text-slate-400 flex gap-2">
                        <span className="text-accent">›</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
