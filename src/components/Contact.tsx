import { profile } from '../content'
import Reveal from './Reveal'
import TypingText from './TypingText'

export default function Contact() {
  return (
    <section id="contact" className="px-6 py-16 max-w-4xl mx-auto">
      <Reveal>
        <div className="card p-6 sm:p-10 relative overflow-hidden">
          <div className="blob w-56 h-56 bg-accent/10 -bottom-16 -right-16 animate-float-slow" aria-hidden />

          <div className="relative flex items-center justify-between mb-6">
            <span className="label-tag">contact</span>
            <h2 className="section-title section-title-invert">Start a session</h2>
          </div>

          <p className="relative text-sm text-slate-500 mb-1 min-h-[1.25rem]">
            <span className="text-accent">{profile.handle}@dev</span>
            <span className="text-slate-600">:~/contact$</span> <TypingText text="ping" speed={110} />
          </p>
          <p className="relative text-slate-400 mb-8 max-w-lg text-sm sm:text-base">
            Open to new opportunities, freelance work, or just a chat about tech.
          </p>

          <div className="relative flex flex-wrap items-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary">
              {profile.email}
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer" className="btn-outline">
              github
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="btn-outline">
              linkedin
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
