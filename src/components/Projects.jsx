import { motion } from 'framer-motion'
import Entry from './Entry'
import { projects } from '../data'

export default function Projects() {
  return (
    <div className="space-y-8">
      {projects.map((p, i) => (
        <motion.article
          key={p.title}
          className="overflow-hidden rounded-xl border border-ink/20 shadow-2xl"
          initial={{ opacity: 0, x: i % 2 ? 60 : -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{ y: -6 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2 bg-card px-4 py-2">
            <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
            <span className="h-3 w-3 rounded-full bg-accent" />
            <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            <span className="ml-3 flex-1 truncate rounded-md bg-base/70 px-3 py-1 font-mono text-xs text-ink/70">
              ~/projects/{p.title.toLowerCase().replaceAll(' ', '-')}
            </span>
          </div>
          <div className="p-5">
            <Entry {...p} />
          </div>
        </motion.article>
      ))}
    </div>
  )
}