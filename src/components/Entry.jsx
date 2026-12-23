import Gallery from './Gallery'
import { motion } from 'framer-motion'
import { LuLaptop, LuSearch, LuTrendingUp, LuHeart, LuSparkles, LuBrain, LuMessageSquare, LuNetwork } from 'react-icons/lu'
import { SiMeta, SiGoogleads, SiReact, SiNodedotjs, SiHostinger, SiStreamlit, SiPython, SiRender } from 'react-icons/si'
import { LuEye, LuHand, LuQrCode, LuVolume2, LuTag } from 'react-icons/lu'
import { SiOpencv, SiFlask } from 'react-icons/si'

const icons = {
  SEO: LuSearch, Performance: LuTrendingUp, 'Meta Ads': SiMeta, 'Google Ads': SiGoogleads,
  Lovable: LuHeart, AI: LuSparkles, LLM: LuBrain, NLP: LuMessageSquare,
  'React.js': SiReact, 'Node.js': SiNodedotjs, Hostinger: SiHostinger, 'RAG Pipeline': LuNetwork,
  Streamlit: SiStreamlit, Python: SiPython, Render: SiRender,
}
Object.assign(icons, {
  YOLOv8: LuEye, OpenCV: SiOpencv, Flask: SiFlask, 'QR Code APIs': LuQrCode,
  MediaPipe: LuHand, CNN: LuNetwork, gTTS: LuVolume2,
})

export default function Entry({ title, date, sub, points, stack, tags, image, images, url, link, logo}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
          {logo && <img src={logo} alt="" className="h-6 w-6 rounded bg-white p-0.5" />}
          {title === 'Freelancer' && <LuLaptop aria-hidden="true" className="h-6 w-6 text-accent" />}
          {link ? <a href={link} target="_blank" rel="noreferrer" className="hover:text-accent">{title}</a> : title}
        </h3>
        {date && <span className="font-mono text-xs uppercase text-ink/55">{date}</span>}
      </div>
      {sub && <p>{sub}</p>}
      {points && <ul className="list-disc pl-5 marker:text-accent">{points.map((p) => <li key={p}>{p}</li>)}</ul>}
      {stack && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {stack.map((name) => {
            const Icon = icons[name]
            return (
              <li key={name} className="flex items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1 text-xs text-ink">
                {Icon && <Icon aria-hidden="true" className="text-sm text-[#4da3ff]" />}
                {name}
              </li>
            )
          })}
        </ul>
      )}
                  {tags && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {tags.split(',').map((tag) => {
            const name = tag.trim()
            const Icon = icons[name] || LuTag
            return (
              <li key={name} className="flex items-center gap-2 rounded-xl border border-ink/10 bg-base/70 px-3 py-2 text-xs font-bold text-ink">
                <Icon aria-hidden="true" size={16} className="text-white" />
                {name}
              </li>
            )
          })}
        </ul>
      )}
                  {(images || image) && <Gallery images={images || [image]} title={title} />}
      {url && <a href={url} target="_blank" rel="noreferrer" className="underline hover:text-accent">View credential</a>}
    </div>
  )
}