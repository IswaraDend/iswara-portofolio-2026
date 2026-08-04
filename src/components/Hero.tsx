import { motion } from 'framer-motion'
import { profile } from '../content'
import TypingText from './TypingText'

export default function Hero() {
  return (
    <section id="top" className="relative px-6 pt-32 pb-16 overflow-hidden">
      <div className="relative max-w-4xl mx-auto">
        <motion.div
          className="card relative overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <span className="corner-tab">'26</span>

          <div className="hidden md:flex absolute inset-y-0 left-0 w-10 items-center justify-center border-r border-line bg-black/20">
            <span className="jp-label">バックエンド・フルスタック</span>
          </div>

          <div className="md:pl-10">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-line">
              <div className="window-dots flex gap-1.5">
                <span className="bg-[#ff5f56]" />
                <span className="bg-[#ffbd2e]" />
                <span className="bg-[#27c93f]" />
              </div>
              <span className="ml-2 text-xs text-slate-500">{profile.handle}@portfolio</span>
            </div>

            <div className="p-6 sm:p-10">
              <motion.div
                className="label-tag mb-5"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                future is now / portfolio 2026
              </motion.div>

              <p className="text-sm text-slate-500 mb-2 min-h-[1.25rem]">
                <span className="text-accent">{profile.handle}@dev</span>
                <span className="text-slate-600">:~$</span> <TypingText text="whoami" speed={90} />
              </p>

              <motion.h1
                className="font-display text-6xl sm:text-8xl text-white tracking-wide leading-[0.95]"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                {profile.name}
              </motion.h1>

              <motion.p
                className="mt-4 text-base sm:text-lg text-slate-400 max-w-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.95 }}
              >
                {profile.tagline}
              </motion.p>

              <motion.div
                className="mt-8 flex flex-wrap items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.15 }}
              >
                <a href="#projects" className="btn-primary">
                  projects
                </a>
                <a href="#experience" className="btn-outline">
                  experience
                </a>
                <a href="#contact" className="btn-outline">
                  contact
                </a>
              </motion.div>

              <motion.div
                className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.3 }}
              >
                <span># {profile.location}</span>
                <span>6.2088° S, 106.8456° E</span>
                <span>EST. 2023</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
