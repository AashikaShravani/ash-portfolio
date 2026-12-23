import { motion } from 'framer-motion'
import { LuBookOpen, LuSchool, LuGraduationCap, LuLandmark } from 'react-icons/lu'
import { education } from '../data'

const icons = [LuBookOpen, LuSchool, LuGraduationCap, LuLandmark]
const colors = ['#4da3ff', '#f1eaea', '#fbb03b']

export default function Education() {
  return (
    <ol className="relative">
      <motion.span
        aria-hidden="true"
        className="absolute bottom-6 left-[22px] top-6 w-2 origin-top rounded-full bg-gradient-to-b from-[#4da3ff] to-accent"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4 }}
      />
      {education.map((e, i) => {
        const Icon = icons[i % icons.length]
        const color = colors[i % colors.length]
        return (
          <motion.li
            key={e.level}
            className="relative flex gap-5 pb-8 last:pb-0"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.3 }}
          >
            <span className="z-[1] flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-4 bg-base" style={{ borderColor: color }}>
              <Icon aria-hidden="true" size={22} color={color} />
            </span>
            <motion.div whileHover={{ x: 8 }} className="flex-1 rounded-2xl border border-ink/10 bg-gradient-to-r from-card to-base p-4">
              <p className="font-['Caveat'] text-xl" style={{ color }}>{e.note}</p>
              <h3 className="text-lg font-extrabold text-ink">{e.level}</h3>
                <p className="flex items-center gap-2 text-sm text-ink/80">
                {e.school.includes('College') ? (
                  <LuLandmark aria-hidden="true" size={18} className="shrink-0 text-white" />
                ) : (
                  <LuSchool aria-hidden="true" size={18} className="shrink-0 text-white" />
                )}
                {e.school}
              </p>
              <div className="mt-3 flex justify-between gap-3 font-mono text-xs uppercase">
                <span className="rounded-md bg-accent px-2 py-1 font-bold text-[#0b0b0c]">{e.score}</span>
                <span className="self-center text-ink/60">{e.year}</span>
              </div>
            </motion.div>
          </motion.li>
        )
      })}
    </ol>
  )
}