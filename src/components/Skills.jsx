import { motion } from 'framer-motion'
import * as Si from 'react-icons/si'
import * as Lu from 'react-icons/lu'

const groups = [
  ['Programming Languages', [['Python', Si.SiPython], ['SQL', Lu.LuDatabase], ['JavaScript', Si.SiJavascript], ['HTML', Si.SiHtml5], ['CSS', Si.SiCss3]]],
  ['AI / ML', [['TensorFlow', Si.SiTensorflow], ['PyTorch', Si.SiPytorch], ['Scikit-learn', Si.SiScikitlearn], ['Keras', Si.SiKeras]]],
  ['Gen AI / NLP', [['LLMs', Lu.LuBrain], ['LangChain', Si.SiLangchain], ['RAG', Lu.LuSearch], ['Prompt Engineering', Lu.LuMessageSquare], ['GANs', Lu.LuSparkles]]],
  ['Computer Vision', [['OpenCV', Si.SiOpencv], ['YOLOv8', Lu.LuEye], ['MediaPipe', Lu.LuHand]]],
  ['Frameworks / Development', [['Flask', Si.SiFlask], ['Django', Si.SiDjango], ['Streamlit', Si.SiStreamlit], ['Vue.js', Si.SiVuedotjs], ['React.js', Si.SiReact], ['Node.js', Si.SiNodedotjs], ['REST APIs', Lu.LuNetwork]]],
  ['Databases', [['MongoDB', Si.SiMongodb], ['MySQL', Si.SiMysql], ['SQLite', Si.SiSqlite], ['NoSQL', Lu.LuDatabase]]],
  ['Data Analysis', [['EDA', Lu.LuBarChart3], ['Web Scraping', Lu.LuGlobe], ['Matplotlib', Lu.LuLineChart], ['Plotly', Si.SiPlotly], ['Seaborn', Lu.LuAreaChart]]],
  ['Tools & Platforms', [['Git', Si.SiGit], ['GitHub', Si.SiGithub], ['Jupyter Notebook', Si.SiJupyter], ['Linux', Si.SiLinux]]],
  ['Marketing & Growth', [['Google Ads', Si.SiGoogleads], ['Meta Ads', Si.SiMeta], ['Email Marketing', Lu.LuMail], ['Google Business Profile', Lu.LuStore], ['Campaign Analytics', Lu.LuTrendingUp]]],
]

export default function Skills() {
  return (
    <div className="gap-4 sm:columns-2">
      {groups.map(([name, skills], i) => (
        <motion.div
          key={name}
          className="mb-4 break-inside-avoid rounded-2xl border border-ink/10 bg-gradient-to-br from-card to-base p-4 shadow-lg"
          initial={{ opacity: 0, scale: 0.9, rotate: i % 2 ? 2 : -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: i % 2 ? 1 : -1 }}
          whileHover={{ scale: 1.04, rotate: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="mb-3 font-bold text-accent">{name}</h3>
          <ul className="grid grid-cols-3 gap-2">
            {skills.map(([label, Icon]) => (
              <li key={label} className="flex flex-col items-center gap-1 rounded-xl bg-base/70 p-2 text-center text-xs text-ink">
                <Icon aria-hidden="true" className="text-2xl text-[#4da3ff]" />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  )
}