import { motion } from 'framer-motion'

const Scribble = ({ children }) => (
  <motion.span
    className="relative mx-1 inline-block px-3 font-bold italic text-accent"
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true }}
  >
    {children}
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="pointer-events-none absolute left-0 top-0 h-full w-full overflow-visible"
      variants={{ hidden: { clipPath: 'inset(-20% 110% -20% -10%)' }, shown: { clipPath: 'inset(-20% -10% -20% -10%)' } }}
      transition={{ duration: 0.9 }}
    >
      <path
        d="M9 24 C3 8 45 1 76 4 C104 8 103 31 72 36 C40 42 0 36 3 22 C6 9 38 3 68 6 C85 8 95 12 97 18"
        fill="none"
        stroke="#4da3ff"
        strokeWidth="2"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </motion.svg>
  </motion.span>
)

const Key = ({ children }) => <strong className="text-[#4da3ff]">{children}</strong>

export default function About() {
  return (
    <div>
      <h2 className="mb-4 text-2xl font-extrabold text-ink">About<span className="text-accent">.</span></h2>

      <div className="space-y-4 font-medium leading-loose text-ink md:text-lg">
        <p>
          I am an <Scribble>AI Developer</Scribble> skilled in <Key>Python</Key>, <Key>Machine Learning</Key>,{' '}
          <Key>LLMs</Key>, <Key>RAG pipelines</Key>, and <Key>SQL</Key>, focused on building intelligent, practical applications.
        </p>
        <p>
          I have gained hands-on industry experience across <Scribble>HCL Tech</Scribble>,{' '}
          <Scribble>Delta Digitech</Scribble>, and <Scribble>SwiftSurprise</Scribble>, working on real-world data and AI solutions.
        </p>
        <p>
          Alongside my internships, I work as a <Scribble>Freelancer</Scribble>, delivering{' '}
          <Key>custom AI and Machine Learning projects</Key> for final-year students from concept to working prototype.
        </p>
      </div>
    </div>
  )
}