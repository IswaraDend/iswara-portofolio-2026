import { highlights } from '../content'
import Reveal from './Reveal'

export default function Highlights() {
  return (
    <section id="highlights" className="px-6 py-16 max-w-4xl mx-auto">
      <Reveal>
        <div className="flex items-center justify-between mb-8">
          <span className="label-tag">highlights</span>
          <h2 className="section-title">What I've built</h2>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-4">
        {highlights.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <div
              className={`card relative p-5 flex flex-col h-full ${i % 2 === 0 ? 'panel-tilt-l' : 'panel-tilt-r'}`}
            >
              <span className="absolute top-3 right-4 font-display text-sm tracking-widest text-accent/60">
                0{i + 1}
              </span>
              <h3 className="font-semibold text-white text-sm sm:text-base mb-2 pr-6">{p.title}</h3>
              <p className="text-sm text-slate-400 flex-1 leading-relaxed">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-accent2">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
