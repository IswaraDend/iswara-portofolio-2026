import { education } from '../content'
import Reveal from './Reveal'

export default function Education() {
  return (
    <section id="education" className="px-6 py-16 max-w-4xl mx-auto">
      <Reveal>
        <div className="flex items-center justify-between mb-8">
          <span className="label-tag">education</span>
          <h2 className="section-title">Education</h2>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-4">
        {education.map((e, i) => (
          <Reveal key={e.school} delay={i * 0.08}>
            <div className={`card p-5 h-full ${i % 2 === 0 ? 'panel-tilt-l' : 'panel-tilt-r'}`}>
              <h3 className="font-semibold text-white text-sm sm:text-base mb-1">{e.degree}</h3>
              <p className="text-sm text-slate-400 mb-2">{e.school}</p>
              <span className="text-xs text-accent2">{e.period}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
