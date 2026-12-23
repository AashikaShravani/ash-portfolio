import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion } from 'framer-motion'

export default function Gallery({ images, title, captions }) {
  const [index, setIndex] = useState(null)
  const open = index !== null
  const many = images.length > 1
  const move = (step) => setIndex((i) => (i + step + images.length) % images.length)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const arrow = 'absolute top-1/2 -translate-y-1/2 p-4 text-4xl text-white/60 hover:text-white'

  return (
    <>
            {captions ? (
        <div className="grid gap-8 pt-3 sm:grid-cols-2">
          {captions.map((c, i) => (
            <motion.figure key={c.title} className="relative rounded-md bg-ink p-3 text-[#0b0b0c] shadow-xl" initial={{ rotate: i % 2 ? 3 : -3 }} whileHover={{ rotate: 0, scale: 1.05 }}>
              <span aria-hidden="true" className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3 bg-accent/80" />
              <button className="block w-full" onClick={() => setIndex(i)}>
                <img src={images[i]} alt={`${c.title} certificate`} loading="lazy" className="aspect-[4/3] w-full bg-white object-contain" />
              </button>
              <figcaption className="pt-3 text-center">
                <p className="font-extrabold">{c.title}</p>
                <p className="text-sm">{c.sub}</p>
                <p className="font-mono text-xs">{c.date}</p>
                {c.url && <a href={c.url} target="_blank" rel="noreferrer" className="text-sm font-bold underline">View credential</a>}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((src, i) => (
            <button key={src} onClick={() => setIndex(i)} className="transition-transform hover:scale-105">
              <img src={src} alt={`${title} picture ${i + 1}`} loading="lazy" className="h-28 w-full rounded-lg border border-ink/10 object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && createPortal(
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex items-center justify-center bg-black/95" onClick={() => setIndex(null)}>
          <img src={images[index]} alt={`${title} picture ${index + 1}`} onClick={(e) => e.stopPropagation()} className="max-h-[80vh] max-w-[85vw] rounded-xl object-contain" />
          <button aria-label="Close" onClick={() => setIndex(null)} className="absolute right-2 top-2 h-12 w-12 rounded-lg text-3xl text-white/60 hover:text-white focus-visible:ring-2 focus-visible:ring-white">×</button>
          {many && (
            <>
              <button aria-label="Previous" onClick={(e) => { e.stopPropagation(); move(-1) }} className={`${arrow} left-2`}>‹</button>
              <button aria-label="Next" onClick={(e) => { e.stopPropagation(); move(1) }} className={`${arrow} right-2`}>›</button>
            </>
          )}
          <p className="absolute bottom-4 text-sm text-white/60">{index + 1} / {images.length}</p>
        </div>,
        document.body,
      )}
    </>
  )
}