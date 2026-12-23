import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { links, roles } from '../data'
import About from './About'


const link = 'underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-[#4da3ff]'

export default function Hero() {
  const [i, setI] = useState(0)
  const [toast, setToast] = useState('')
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 3000)
    return () => clearInterval(t)
  }, [])
  const say = (msg) => { setToast(msg); setTimeout(() => setToast(''), 1800) }
  const copyEmail = async () => {
    if (!links.email) return say('Email not added yet')
    try { await navigator.clipboard.writeText(links.email); say('Email copied') } catch { say(links.email) }
  }
  const item = (label, href) => (
    <a className={link} href={href || '#home'} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
      onClick={href ? undefined : () => say(`${label} not added yet`)}>{label}</a>
  )
  return (
    <section id="home">
      <div className="mb-10 flex items-center gap-5">
        <img src="/profile.jpg" alt="Aashika Shravani" className="h-[88px] w-[88px] shrink-0 rounded-full border-2 border-accent p-[3px]" />
        <div>
          <h1 className="text-2xl font-extrabold text-ink md:text-3xl">Aashika Shravani KB</h1>
          <AnimatePresence mode="wait">
            <motion.p key={i} className="text-[#fbb03b]" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>{roles[i]}</motion.p>
          </AnimatePresence>
          <div className="mt-1 flex flex-wrap gap-x-4">
            {item('LinkedIn', links.linkedin)}
            {item('GitHub', links.github)}
            <button className={link} onClick={copyEmail}>Email</button>
            {item('Phone', links.phone && `tel:${links.phone}`)}
          </div>
        </div>
      </div>

        <motion.a
        href="/resume.pdf"
        download="Aashika_Shravani_Resume.pdf"
        className="mb-8 flex w-fit items-center gap-2 rounded-md border border-dashed border-accent/70 px-3 py-1.5 font-mono text-xs text-ink hover:bg-accent hover:text-[#0b0b0c]"
        whileHover={{ rotate: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <span aria-hidden="true">$</span>
        download resume --hire-me
        <motion.span
          aria-hidden="true"
          className="h-3.5 w-1.5 bg-current"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1] }}
        />
      </motion.a>

      <About />
      {toast && <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-lg border border-accent bg-card px-4 py-2">{toast}</div>}
    </section>
  )
}
