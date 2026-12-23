// Edit your details here. Empty strings are placeholders.
export const links = { linkedin: 'https://www.linkedin.com/in/aashikashravani/', github: 'https://github.com/AashikaShravani', email: 'aashikashravani@gmail.com', phone: '+91 8778745324' }
export const roles = ['Learning to Build', 'Curious girl to explore code', 'Overthinking mind']
export const about = [
  'Built a credit risk ML dashboard as an intern at HCL Tech.',
  'Built a RAG-powered document chatbot at Delta Digitech.',
  'Projects include Sign Language Detection, Stray Cattle Monitoring, Fall Detection and PromptVision.',
  'Works with Python, LangChain, FAISS, YOLOv8, OpenCV, Flask, React and Streamlit.',
]
// image: put a file in public/ and write '/name.jpg'
const logo = (domain) => `https://www.google.com/s2/favicons?domain=${domain}&sz=64`

export const experience = [
  { title: 'SwiftSurprise | AI Marketing Analyst Intern', date: 'May 2026 - Jun 2026', link: 'https://www.swiftsurprise.com/', logo: logo('swiftsurprise.com'), stack: ['SEO', 'Performance', 'Meta Ads', 'Google Ads'], points: ['Monitored and optimized Google Ads, Meta Ads, and segmented email marketing campaigns to improve audience targeting, ad spend efficiency, and engagement.', 'Managed and optimized the company Google Business Profile to strengthen local search visibility and customer reach.'] },
  { title: 'Freelancer', stack: ['Lovable', 'AI', 'LLM', 'NLP'], date: 'Aug 2025 - Apr 2026', images: ['/1.jpg', '/2.jpg', '/3.jpeg','/4.jpg','/5.jpeg'], points: ['Developed academic software projects for engineering students based on individual project requirements.'] },
  { title: 'Delta Digitech | AI Developer Intern', date: 'Feb 2025 - May 2025', link: 'https://www.deltamedia.in/', logo: logo('deltamedia.in'), stack: ['React.js', 'Node.js', 'Hostinger', 'RAG Pipeline'], points: ['Developed and deployed a RAG-based document Q&A chatbot using LangChain, FAISS, and GPT models to retrieve contextual answers from PDF and DOCX files.', 'Integrated SQLite storage for chat history and document metadata while managing deployment, environment setup, and performance optimization.'] },
  { title: 'HCL Tech | Data Analyst Intern', date: 'Dec 2024 - Feb 2025', link: 'https://www.hcltechbee.com/', logo: logo('hcltechbee.com'), stack: ['Streamlit', 'Python', 'Render'], points: ['Worked on financial features and trained Logistic Regression and Random Forest models to classify loan applicants into low-, medium-, and high-risk segments.', 'Built an interactive Streamlit dashboard to visualize default probabilities and explore model predictions.'] },
]
export const hackathons = [
  { badge: '24hr Challenge', title: 'Encryptcon 24-Hr Hackathon', place: 'Finalist', medal: '🏅', about: 'Participated in a 24-hour hackathon and developed an innovative solution.', venue: 'IIT Madras, Chennai', date: '4th January 2024', images: ['/14.png', '/15.jpeg'] },
  { badge: 'National Level', title: 'New India Vibrant Hackathon', place: '2nd Prize', medal: '🥈', about: 'Reached the grand finale of a national-level hackathon and secured second prize. Competed against top teams from across India.', venue: 'Surat Municipal Corporation, Surat', date: '25th November 2023', images: ['/12.png', '/13.png'] },
]
export const projects = [
  { title: 'Stray Cattle Monitoring', link: 'https://github.com/AashikaShravani/Gujarat-Cattle-Detection', tags: 'Python, YOLOv8, OpenCV, Flask, QR Code APIs', images: ['/6.png','/7.jpeg','/8.jpg','/9.png'], points: [
    'Developed a real-time cattle detection system using YOLOv8 and OpenCV.',
    'Built a Flask analytics dashboard and a prototype IoT tracking belt concept for route mapping and QR-based identification.'] },
  { title: 'Sign Language Detection with Voice', link: 'https://github.com/AashikaShravani/SignLanguageDetection-With-Voice',tags: 'Python, MediaPipe, OpenCV, CNN, gTTS, Flask', images: ['/10.png','/11.png'], points: [
    'Developed a real-time hand gesture recognition system using MediaPipe and CNN.',
    'Converted recognised sign language gestures into text and speech to support communication accessibility.'] },
]
export const certifications = [
  { title: 'IBM', sub: 'Machine Learning with Python', image: '/17.png' },
  { title: 'Cisco', sub: 'Data Analytics Essentials', image: '/16.png' },
  { title: 'OpenCV University', sub: 'OpenCV Bootcamp', image: '/18.png' },
  { title: 'ActiveLoop', sub: 'Train and Fine-tune LLMs for Production', image: '/19.png'},
]
export const education = [
  { level: 'SSLC', school: 'Shemford Futuristic School, Vaniyambadi', score: '75%', year: '2020', note: 'where it started' },
  { level: 'HSC', school: 'Shemford Futuristic School, Vaniyambadi', score: '75%', year: '2022', note: 'picked up speed' },
  { level: 'B.Sc AIML', school: 'Rathinam College of Arts and Science, Coimbatore', score: 'CGPA 8.5', year: '2022-2025', note: 'found my track: AI' },
]