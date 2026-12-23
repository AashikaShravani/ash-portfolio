import { motion } from 'framer-motion'

export default function Section({ id, title, children }) {
  return (
    <motion.section id={id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }}>
      <h2 className="mb-4 text-2xl font-extrabold text-ink">{title}<span className="text-accent">.</span></h2>
      {children}
    </motion.section>
  )
}