import { motion } from 'framer-motion'
import Gallery from './Gallery'
import { hackathons } from '../data'

export default function Hackathons() {
  return (
    <div className="space-y-6">
      {hackathons.map((h) => (
        <motion.article key={h.title} className="flex flex-col overflow-hidden rounded-2xl sm:flex-row" whileHover={{ scale: 1.02, rotate: -0.5 }}>
          <div className="flex flex-col items-center justify-center gap-1 bg-accent p-5 text-center text-[#0b0b0c] sm:w-40">
            <span aria-hidden="true" className="text-5xl">{h.medal}</span>
            <p className="text-lg font-extrabold uppercase">{h.place}</p>
            <p className="font-mono text-xs">{h.date}</p>
          </div>
          <div className="relative flex-1 border-t-2 border-dashed border-base bg-card p-5 sm:border-l-2 sm:border-t-0">
            <p className="font-mono text-xs uppercase text-accent">{h.badge}</p>
            <h3 className="mt-1 text-xl font-extrabold uppercase text-ink">
              {h.link ? <a href={h.link} target="_blank" rel="noreferrer" className="hover:text-accent">{h.title}</a> : h.title}
            </h3>
            <p className="mt-2 text-sm text-ink/80">{h.about}</p>
            <p className="mt-3 text-sm font-bold text-ink">📍 {h.venue}</p>
            {h.images && <Gallery images={h.images} title={h.title} />}
          </div>
        </motion.article>
      ))}
    </div>
  )
}