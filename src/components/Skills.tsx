import { skills } from '../content'
import Reveal from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="px-6 py-16 max-w-4xl mx-auto">
      <Reveal>
        <div className="flex items-center justify-between mb-8">
          <span className="label-tag">skills</span>
          <h2 className="section-title">Stack & tools</h2>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-4">
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.06}>
            <div
              className={`card relative p-5 h-full ${i % 2 === 0 ? 'panel-tilt-l' : 'panel-tilt-r'}`}
            >
              <span className="absolute top-3 right-4 font-display text-sm tracking-widest text-accent/60">
                0{i + 1}
              </span>
              <p className="text-xs text-accent mb-3">// {group.category}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
