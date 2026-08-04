import { projects, type Project } from '../content'
import Reveal from './Reveal'

const typeStyles: Record<Project['type'], string> = {
  'full-stack': 'text-accent border-accent/30 bg-accent/5',
  frontend: 'text-accent2 border-accent2/30 bg-accent2/5',
  backend: 'text-slate-300 border-line bg-white/[0.03]',
}

export default function Projects() {
  return (
    <section id="projects" className="px-6 py-16 max-w-4xl mx-auto">
      <Reveal>
        <div className="flex items-center justify-between mb-8">
          <span className="label-tag">projects</span>
          <h2 className="section-title">Selected work</h2>
        </div>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <div
              className={`card relative p-5 flex flex-col h-full ${i % 2 === 0 ? 'panel-tilt-l' : 'panel-tilt-r'}`}
            >
              <span className="absolute top-3 right-4 font-display text-sm tracking-widest text-accent/60">
                0{i + 1}
              </span>
              <div className="flex items-start justify-between gap-3 mb-2 pr-6">
                <h3 className="font-semibold text-white text-sm sm:text-base">{p.title}</h3>
                <span className={`shrink-0 text-[10px] px-2 py-0.5 rounded border ${typeStyles[p.type]}`}>
                  {p.type}
                </span>
              </div>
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
