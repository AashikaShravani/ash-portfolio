import Sidebar from './components/Sidebar'
import Hero from './components/Hero'
import Section from './components/Section'
import Entry from './components/Entry'
import Skills from './components/Skills'
import Hackathons from './components/Hackathons'
import Gallery from './components/Gallery'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Background from './components/Background'
import { certifications, education, experience, hackathons, projects } from './data'
import { motion } from 'framer-motion'


const timeline = (list) => (
  <div className="border-l border-ink/10">
    {list.map((e) => (
      <div key={e.title} className="relative pb-9 pl-6 last:pb-0">
        <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full bg-accent shadow-[0_0_12px_#fbb03b]" />
        <Entry {...e} />
      </div>
    ))}
  </div>
)
const cards = (list) => (
  <div className="space-y-4">
    {list.map((e, i) => (
      <motion.div
        key={e.title}
        className="rounded-2xl border border-ink/10 bg-gradient-to-br from-card to-base p-4 shadow-lg"
        initial={{ opacity: 0, scale: 0.9, rotate: i % 2 ? 1 : -1 }}
        whileInView={{ opacity: 1, scale: 1, rotate: i % 2 ? 0.5 : -0.5 }}
        whileHover={{ scale: 1.02, rotate: 0 }}
        viewport={{ once: true }}
      >
        <Entry {...e} />
      </motion.div>
    ))}
  </div>
)

export default function App() {
  return (
    <div className="mx-auto px-5 md:grid md:grid-cols-[200px_minmax(0,680px)] md:justify-center md:gap-14">
      <Background />
      <Sidebar />
      <main className="space-y-20 pb-32 pt-8 md:pt-16">
        <Hero />
        <Section id="skills" title="Technical Skills"><Skills /></Section>
        <Section id="experience" title="Experience"><Experience /></Section>
        <Section id="projects" title="Projects"><Projects /></Section>
        <Section id="hackathon" title="Hackathon"><Hackathons /></Section>
        <Section id="certification" title="Certification"><Gallery title="Certificate" captions={certifications} images={certifications.map((c) => c.image)} /></Section>
        <Section id="education" title="Education"><Education /></Section>
      </main>
    </div>
  )
}
