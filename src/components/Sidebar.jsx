import { useEffect, useState } from 'react'

const items = ['home', 'skills', 'experience', 'projects', 'hackathon', 'certification', 'education']

export default function Sidebar() {
  const [active, setActive] = useState('home')
  useEffect(() => {
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.body.scrollHeight - 4
      let current = 'home'
      items.forEach((id) => {
        if (document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.35) current = id
      })
      setActive(atEnd ? 'education' : current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className="sticky top-0 z-10 bg-base py-3 border-b border-ink/10 md:self-start md:border-0 md:pt-16">
      <a href="#home" className="text-2xl font-extrabold text-ink">ASH<span className="text-accent">.</span></a>
      <ul className="mt-2 flex gap-5 overflow-x-auto md:mt-7 md:flex-col md:gap-3">
        {items.map((id) => (
          <li key={id}>
            <a href={`#${id}`} className={`capitalize transition-colors duration-200 hover:text-accent ${active === id ? 'text-accent' : 'text-ink/55'}`}>{id}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
