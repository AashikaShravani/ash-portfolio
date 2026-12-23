import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Entry from './Entry'
import { experience } from '../data'

export default function Experience() {
  const [active, setActive] = useState(0)
  const job = experience[active]

  return (
    <div>
      <div className="flex gap-1 overflow-x-auto pt-2">
        {experience.map((e, i) => (
          <button
            key={e.title}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`flex shrink-0 items-center gap-2 rounded-t-xl px-4 py-2 text-sm font-bold transition-all ${
              i === active ? 'bg-accent text-[#0b0b0c]' : 'translate-y-1 bg-card text-ink/70 hover:translate-y-0 hover:text-ink'
            }`}
          >
            {e.logo && <img src={e.logo} alt="" className="h-5 w-5 rounded bg-white p-0.5" />}
            {e.title.split('|')[0].trim()}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-b-2xl rounded-tr-2xl border-t-4 border-accent bg-gradient-to-br from-card to-base p-5 shadow-2xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={job.title}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.25 }}
          >
            <Entry {...job} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}