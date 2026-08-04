import { about, aboutLead, aboutSpecs } from '../content'
import Reveal from './Reveal'

export default function About() {
  return (
    <section id="about" className="px-6 py-16 max-w-4xl mx-auto">
      <Reveal>
        <div className="card p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <span className="label-tag">about</span>
            <h2 className="section-title section-title-invert">./readme.md</h2>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-3">
              <p className="text-lg sm:text-xl font-semibold text-white leading-snug mb-4">{aboutLead}</p>
              <p className="text-slate-400 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                {about}
              </p>
            </div>

            <div className="md:col-span-2 space-y-3">
              {aboutSpecs.map((s) => (
                <div key={s.label} className="rounded-md border border-line bg-white/[0.02] px-3 py-2.5">
                  <p className="text-[11px] text-accent mb-1">{s.label}</p>
                  <p className="text-sm text-slate-300">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
