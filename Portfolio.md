SAINIDITH R PORTFOLIO: ALL SOURCE CODE

HOW TO USE
1. Make a folder named sainidith-portfolio and open it in VS Code.
2. Create each file below at the path shown in its heading and paste in its code.
3. Put your photo at src/assets/sainidith.jpg and public/sainidith.jpg, and your resume at public/Sainidith_R_Resume.pdf. (These binary files are in the zip I sent; they cannot be pasted as text.)
4. In the terminal run:
   npm install react react-dom framer-motion lucide-react @fontsource/syne @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono
   npm install -D vite @vitejs/plugin-react
   npm run dev

==============================================================================
FILE: package.json
==============================================================================
{
  "name": "sainidith-portfolio",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "build:single": "vite build -c vite.artifact.config.js"
  },
  "dependencies": {
    "@fontsource/ibm-plex-mono": "^5.3.2",
    "@fontsource/ibm-plex-sans": "^5.3.1",
    "@fontsource/syne": "^5.3.1",
    "framer-motion": "^15.0.3",
    "lucide-react": "^1.94.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^6.3.1",
    "vite": "^8.4.5",
    "vite-plugin-singlefile": "^2.3.4"
  }
}

==============================================================================
FILE: vite.config.js
==============================================================================
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 700 },
})

==============================================================================
FILE: index.html
==============================================================================
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sainidith R | VLSI Engineering Student</title>
    <meta
      name="description"
      content="Portfolio of Sainidith R, a first-year B.Tech Electrical and Electronics (VLSI) student at KPR Institute of Technology, Coimbatore. Hackathon projects, skills, certifications and contact details."
    />
    <meta name="author" content="Sainidith R" />
    <meta name="theme-color" content="#0a0907" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="Sainidith R | VLSI Engineering Student" />
    <meta
      property="og:description"
      content="First-year VLSI student building toward a career in chip design. Projects from Pitchxraise'26, NASA Space Apps 2026 and SRISHTI 2k26."
    />
    <meta property="og:image" content="/sainidith.jpg" />
    <meta name="twitter:card" content="summary" />
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Sainidith R",
        "jobTitle": "B.Tech student, Electrical and Electronics Engineering (VLSI)",
        "alumniOf": "KPR Institute of Technology",
        "email": "mailto:sainidithr@gmail.com",
        "sameAs": [
          "https://github.com/sainidithr-creator",
          "https://www.linkedin.com/in/sainidith-r/"
        ]
      }
    </script>
  </head>
  <body>
    <noscript>This portfolio needs JavaScript. Email Sainidith at sainidithr@gmail.com.</noscript>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

==============================================================================
FILE: public/robots.txt
==============================================================================
User-agent: *
Allow: /

==============================================================================
FILE: public/favicon.svg
==============================================================================
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0a0907"/><rect x="18" y="18" width="28" height="28" rx="4" fill="none" stroke="#e8923f" stroke-width="3"/><path d="M26 12v6M38 12v6M26 46v6M38 46v6M12 26h6M12 38h6M46 26h6M46 38h6" stroke="#e8923f" stroke-width="3" stroke-linecap="round"/><path d="M26 38l6-12 6 12" fill="none" stroke="#ffc46b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>

==============================================================================
FILE: src/main.jsx
==============================================================================
import React from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/syne/latin-600.css'
import '@fontsource/syne/latin-800.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import '@fontsource/ibm-plex-sans/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

==============================================================================
FILE: src/App.jsx
==============================================================================
import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader'
import CircuitBackground from './components/CircuitBackground'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'

const seenLoader = () => {
  try {
    return sessionStorage.getItem('boot-seen') === '1'
  } catch {
    return false
  }
}

export default function App() {
  const [booting, setBooting] = useState(() => !seenLoader())

  const done = useCallback(() => {
    try {
      sessionStorage.setItem('boot-seen', '1')
    } catch {
      /* storage can be unavailable; the loader simply shows again next visit */
    }
    setBooting(false)
  }, [])

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <CircuitBackground />
      <Cursor />
      <AnimatePresence>{booting && <Loader onDone={done} />}</AnimatePresence>
      <Navbar />
      <main className="page">
        <Hero ready={!booting} />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

==============================================================================
FILE: src/data/content.js
==============================================================================
import photo from '../assets/sainidith.jpg'

// All portfolio content lives here. Edit this file to update the site.
// Only facts supplied by Sainidith are included.

export const profile = {
  name: 'Sainidith R',
  firstName: 'Sainidith',
  headline: 'Learning to design the chips behind everything electronic.',
  intro:
    'First-year B.Tech student in Electrical and Electronics Engineering (VLSI) at KPR Institute of Technology, Coimbatore. I build hardware and software projects with teammates and compete in hackathons.',
  photo,
  resume: `${import.meta.env.BASE_URL}Sainidith_R_Resume.pdf`,
  email: 'sainidithr@gmail.com',
  github: 'https://github.com/sainidithr-creator',
  linkedin: 'https://www.linkedin.com/in/sainidith-r/',
}

export const about = {
  paragraphs: [
    'I am an 18-year-old engineering student from Trichy, now studying in Coimbatore. My branch is VLSI, the craft of putting millions of transistors on a single chip, and it is where I want my career to be.',
    'I started with C, Arduino and ESP32 boards, and I have built hardware projects and taken part in hackathons with my team. Right now I am building a foundation in digital electronics, CMOS technology and chip design.',
  ],
  facts: [
    { label: 'Studying', value: 'B.Tech, Electrical and Electronics Engineering (VLSI), 1st year' },
    { label: 'College', value: 'KPR Institute of Technology, Coimbatore' },
    { label: 'School', value: '12th, CBSE (passed)' },
    { label: 'Languages', value: 'Tamil (native), English (good), German (learning)' },
    { label: 'Aiming for', value: 'A career in the VLSI and semiconductor industry' },
  ],
}

// level: 'working' = used in real projects, 'learning' = currently studying it.
export const skillGroups = [
  {
    title: 'Programming',
    items: [
      { name: 'C', level: 'working' },
      { name: 'Python', level: 'working' },
      { name: 'C++', level: 'learning' },
    ],
  },
  {
    title: 'Hardware and tools',
    items: [
      { name: 'Arduino', level: 'working' },
      { name: 'ESP32', level: 'working' },
      { name: 'MATLAB', level: 'working' },
    ],
  },
  {
    title: 'Interests I am building toward',
    items: [
      { name: 'Digital electronics', level: 'learning' },
      { name: 'CMOS technology', level: 'learning' },
      { name: 'Integrated-circuit design', level: 'learning' },
    ],
  },
  {
    title: 'Languages',
    items: [
      { name: 'Tamil', level: 'native' },
      { name: 'English', level: 'good' },
      { name: 'German', level: 'learning' },
    ],
  },
]

export const levelMeta = {
  native: { label: 'Native', fill: 1 },
  good: { label: 'Good', fill: 0.78 },
  working: { label: 'Used in projects', fill: 0.6 },
  learning: { label: 'Learning', fill: 0.28 },
}

export const projects = [
  {
    id: 'weld',
    featured: true,
    title: 'Smart Weld Helmet',
    badge: 'II Prize, Pitchxraise\u201926',
    context: 'Team VLSI Boys: Sainidith, Naveen, Solaiappan, Srijesh',
    summary:
      'A five-in-one welding helmet that tackles the problems of ordinary helmets together: arc glare, toxic fumes, heat and sweat, slow communication and missing hazard alerts.',
    points: [
      'Polarised auto-dark screen with a light sensor that reacts to the arc',
      'Built-in gas filters for toxic fumes',
      'Cooling fan system for long shifts',
      'Mini speaker for instructions and emergency alerts',
    ],
    tags: ['Light sensor', 'Gas filters', 'Cooling fan', 'Speaker module'],
  },
  {
    id: 'firetrace',
    title: 'FIRETRACE',
    badge: 'NASA Space Apps 2026',
    context: 'Team Stellar',
    summary:
      'A web platform that turns decades of satellite fire observations into interactive, trustworthy fire intelligence. It compares MODIS and VIIRS sensor data and has a SAFEZONE alert concept.',
    points: [
      'Pilot region: South Sumatra, Indonesia',
      'Original-versus-harmonized fire activity maps and a historical timeline',
    ],
    tags: ['React', 'TypeScript', 'MapLibre GL', 'FastAPI', 'PostGIS', 'NASA FIRMS'],
  },
  {
    id: 'controller',
    title: 'Adaptive Self-Diagnosing Embedded Controller',
    badge: 'SRISHTI 2k26, national level',
    context: 'Technical paper and prototype, PSG Tech',
    summary:
      'An edge controller for harsh environments. It checks whether a sensor can be trusted, fuses temperature, humidity, vibration, current and voltage readings, and switches to a safer mode when it finds a fault.',
    points: ['Runs locally on an ESP32 or STM32 class controller, no cloud needed'],
    tags: ['ESP32', 'Sensor fusion', 'Edge AI', 'Adaptive control'],
  },
]

export const timeline = [
  { date: '19 Aug to 8 Sep 2026', title: 'NSS Rural Outreach and Community Empowerment', note: 'Community service programme.' },
  { date: '26 Sep 2026', title: 'CASCAII \u201926, EConexus', note: 'Inter-collegiate fest at PSG College of Arts and Science.' },
  { date: '1 Oct 2026', title: 'GUVI x HCL webinar', note: 'Build and deploy AI applications with Docker and Kubernetes.' },
  { date: '9 Oct 2026', title: 'PitchXRaise \u201926, II Prize', note: 'Paper presentation by IEEE Instrumentation and Measurement Society, KPRIET student branch. Team project: Smart Weld Helmet.', highlight: true },
  { date: '10 Oct 2026', title: 'GITRONIX, GitHub Beyond the Basics', note: 'Technical event by IEEE Education Society, KPRIET student branch.' },
  { date: '10 to 11 Oct 2026', title: 'SRISHTI 2K26, national-level symposium', note: 'Hosted by PSG College of Technology. Entry: embedded controller paper.' },
  { date: '14 to 15 Nov 2026', title: 'NASA Space Apps Challenge 2026', note: 'Team Stellar. Project: FIRETRACE.' },
  { date: '4 to 5 Dec 2026', title: 'FUSION 2026, 24-hour hardware hackathon', note: 'KPRIET. Theme: Smart Cities and Civil Infrastructure.' },
]

export const certifications = [
  { name: 'AI Fundamentals: Foundations for Understanding AI', issuer: 'IBM SkillsBuild', date: '19 Nov 2026' },
  { name: 'Gemini Certified Student (K12)', issuer: 'Google for Education', date: '11 Nov 2026' },
  { name: 'Yuva AI for All', issuer: 'NASSCOM FutureSkills Prime', date: '11 Nov 2026' },
  { name: 'Project Manager Job Simulation', issuer: 'Siemens Mobility on Forage', date: 'Oct 2026' },
  { name: 'MATLAB Onramp', issuer: 'MathWorks', date: 'Certificate' },
]

==============================================================================
FILE: src/components/About.jsx
==============================================================================
import { motion } from 'framer-motion'
import { about } from '../data/content'
import SectionTitle from './SectionTitle'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section__inner">
        <SectionTitle>About me</SectionTitle>
        <div className="about__grid">
          <div className="about__text">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <motion.dl
            className="facts"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            {about.facts.map((f) => (
              <div className="fact" key={f.label}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  )
}

==============================================================================
FILE: src/components/Certifications.jsx
==============================================================================
import { certifications } from '../data/content'
import SectionTitle from './SectionTitle'

export default function Certifications() {
  return (
    <section className="section" id="certifications" aria-labelledby="certifications-title">
      <div className="section__inner">
        <SectionTitle>Certifications</SectionTitle>
        <ul className="certs">
          {certifications.map((c) => (
            <li className="cert" key={c.name}>
              <span className="cert__name">{c.name}</span>
              <span className="cert__issuer">{c.issuer}</span>
              <span className="cert__date">{c.date}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

==============================================================================
FILE: src/components/CircuitBackground.jsx
==============================================================================
import { useEffect, useRef } from 'react'

// Orthogonal copper traces with small light pulses travelling along them.
export default function CircuitBackground() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const GRID = 44
    let w = 0
    let h = 0
    let traces = []
    let raf = 0
    let last = 0

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const cols = Math.floor(w / GRID)
      const rows = Math.floor(h / GRID)
      const count = w < 700 ? 9 : 22
      traces = []
      for (let i = 0; i < count; i++) {
        let x = Math.floor(Math.random() * cols)
        let y = Math.floor(Math.random() * rows)
        let horizontal = Math.random() > 0.5
        const pts = [[x * GRID, y * GRID]]
        const segs = 5 + Math.floor(Math.random() * 6)
        for (let s = 0; s < segs; s++) {
          const len = 1 + Math.floor(Math.random() * 4)
          const dir = Math.random() > 0.5 ? 1 : -1
          if (horizontal) x = Math.max(0, Math.min(cols, x + dir * len))
          else y = Math.max(0, Math.min(rows, y + dir * len))
          pts.push([x * GRID, y * GRID])
          horizontal = !horizontal
        }
        let total = 0
        const lens = []
        for (let k = 1; k < pts.length; k++) {
          const d = Math.abs(pts[k][0] - pts[k - 1][0]) + Math.abs(pts[k][1] - pts[k - 1][1])
          lens.push(d)
          total += d
        }
        traces.push({ pts, lens, total, t: Math.random(), speed: 0.04 + Math.random() * 0.05 })
      }
    }

    const pointAt = (tr, dist) => {
      let d = dist
      for (let k = 0; k < tr.lens.length; k++) {
        if (d <= tr.lens[k]) {
          const a = tr.pts[k]
          const b = tr.pts[k + 1]
          const f = tr.lens[k] ? d / tr.lens[k] : 0
          return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
        }
        d -= tr.lens[k]
      }
      return tr.pts[tr.pts.length - 1]
    }

    const draw = (dt) => {
      ctx.clearRect(0, 0, w, h)
      ctx.lineWidth = 1.2
      ctx.lineJoin = 'round'
      for (const tr of traces) {
        ctx.strokeStyle = 'rgba(200,121,58,0.1)'
        ctx.beginPath()
        tr.pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)))
        ctx.stroke()
        ctx.fillStyle = 'rgba(200,121,58,0.22)'
        const [sx, sy] = tr.pts[0]
        const [ex, ey] = tr.pts[tr.pts.length - 1]
        ctx.beginPath()
        ctx.arc(sx, sy, 2.5, 0, 6.283)
        ctx.arc(ex, ey, 2.5, 0, 6.283)
        ctx.fill()
        if (!reduce) {
          tr.t = (tr.t + tr.speed * dt) % 1.15
          if (tr.t <= 1) {
            const [px, py] = pointAt(tr, tr.t * tr.total)
            const g = ctx.createRadialGradient(px, py, 0, px, py, 7)
            g.addColorStop(0, 'rgba(255,179,71,0.55)')
            g.addColorStop(1, 'rgba(255,179,71,0)')
            ctx.fillStyle = g
            ctx.beginPath()
            ctx.arc(px, py, 7, 0, 6.283)
            ctx.fill()
          }
        }
      }
    }

    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0)
      last = now
      if (!document.hidden) draw(dt)
      raf = requestAnimationFrame(loop)
    }

    build()
    if (reduce) draw(0)
    else raf = requestAnimationFrame(loop)

    let resizeTimer
    const onResize = () => {
      clearTimeout(resizeTimer)
      resizeTimer = setTimeout(() => {
        build()
        if (reduce) draw(0)
      }, 200)
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resizeTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={ref} className="circuit-canvas" aria-hidden="true" />
}

==============================================================================
FILE: src/components/Contact.jsx
==============================================================================
import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Copy, FileText } from 'lucide-react'
import { profile } from '../data/content'
import { GithubIcon, LinkedinIcon } from './Icons'
import SectionTitle from './SectionTitle'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [hint, setHint] = useState(false)
  const mailRef = useRef(null)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard can be blocked (for example inside an embedded page): select the address instead.
      const range = document.createRange()
      range.selectNodeContents(mailRef.current)
      const sel = window.getSelection()
      sel.removeAllRanges()
      sel.addRange(range)
      setHint(true)
      setTimeout(() => setHint(false), 3000)
    }
  }

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="section__inner">
        <SectionTitle>Let&rsquo;s talk</SectionTitle>
        <p className="contact__lead">
          I am open to internships, project collaborations and hackathon teams. Email is the fastest way to reach me.
        </p>
        <a className="contact__mail" ref={mailRef} href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact__actions">
          <button type="button" className="btn btn--primary" onClick={copy}>
            <Copy size={16} aria-hidden="true" /> Copy email
          </button>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon /> GitHub
          </a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            <LinkedinIcon /> LinkedIn
          </a>
          <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer">
            <FileText size={16} aria-hidden="true" /> Resume
          </a>
        </div>
      </div>
      <AnimatePresence>
        {(copied || hint) && (
          <motion.div
            className="toast"
            role="status"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
          >
            {copied ? 'Email copied' : 'Address selected. Press Ctrl+C or long-press to copy.'}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

==============================================================================
FILE: src/components/Cursor.jsx
==============================================================================
import { useEffect, useRef } from 'react'

export default function Cursor() {
  const ring = useRef(null)
  const dot = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return undefined

    let x = -100
    let y = -100
    let rx = -100
    let ry = -100
    let raf = 0

    const move = (e) => {
      x = e.clientX
      y = e.clientY
      ring.current?.classList.add('is-visible')
      dot.current?.classList.add('is-visible')
      const hot = e.target.closest?.('a, button, [data-cursor]')
      ring.current?.classList.toggle('is-hover', Boolean(hot))
    }
    const leave = () => {
      ring.current?.classList.remove('is-visible')
      dot.current?.classList.remove('is-visible')
    }
    const loop = () => {
      rx += (x - rx) * 0.16
      ry += (y - ry) * 0.16
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  return (
    <>
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  )
}

==============================================================================
FILE: src/components/Footer.jsx
==============================================================================
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <span>&copy; {new Date().getFullYear()} Sainidith R</span>
        <span>B.Tech EEE (VLSI), KPR Institute of Technology, Coimbatore</span>
      </div>
    </footer>
  )
}

==============================================================================
FILE: src/components/Hero.jsx
==============================================================================
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, FileText } from 'lucide-react'
import { profile } from '../data/content'
import InverterDemo from './InverterDemo'

export default function Hero({ ready }) {
  const reduce = useReducedMotion()

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero__grid">
        <div>
          <motion.div
            className="hero__who"
            initial={reduce ? false : { opacity: 0, x: -16 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <img className="hero__photo" src={profile.photo} alt="Portrait of Sainidith R" width="56" height="56" />
            <p className="hero__role">
              <strong>B.Tech EEE (VLSI), 1st year</strong>
              KPR Institute of Technology, Coimbatore
            </p>
          </motion.div>

          <h1 id="hero-name" className="hero__name" aria-label={profile.name}>
            {profile.name.split(' ').map((word, wi, words) => {
              const offset = words.slice(0, wi).join(' ').length + (wi ? 1 : 0)
              return (
                <span className="word" key={word} aria-hidden="true">
                  {word.split('').map((c, i) => (
                    <motion.span
                      key={i}
                      className="char"
                      initial={reduce ? false : { y: '70%', opacity: 0, rotateX: -70 }}
                      animate={ready ? { y: 0, opacity: 1, rotateX: 0 } : {}}
                      transition={{ duration: 0.7, delay: 0.25 + (offset + i) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {c}
                    </motion.span>
                  ))}
                </span>
              )
            })}
          </h1>

          <motion.p
            className="hero__headline"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.9 }}
          >
            {profile.headline}
          </motion.p>
          <motion.p
            className="hero__intro"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 1.0 }}
          >
            {profile.intro}
          </motion.p>
          <motion.div
            className="hero__actions"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 1.1 }}
          >
            <a className="btn btn--primary" href="#projects">
              See my projects <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className="btn" href={profile.resume} target="_blank" rel="noopener noreferrer">
              <FileText size={16} aria-hidden="true" /> View resume
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
        >
          <InverterDemo />
        </motion.div>
      </div>
    </section>
  )
}

==============================================================================
FILE: src/components/Icons.jsx
==============================================================================
export function GithubIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  )
}

export function LinkedinIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}

==============================================================================
FILE: src/components/InverterDemo.jsx
==============================================================================
import { useState } from 'react'

// A CMOS inverter, the simplest gate on a chip. Flip the input and watch which
// transistor conducts: PMOS pulls the output up to VDD, NMOS pulls it down to GND.
export default function InverterDemo() {
  const [input, setInput] = useState(0)
  const output = input ? 0 : 1
  const pmosOn = input === 0
  const nmosOn = input === 1

  return (
    <figure className="inverter" aria-label="Interactive CMOS inverter diagram">
      <svg className="inverter__svg" viewBox="0 0 360 330" role="img" aria-label={`CMOS inverter with input ${input} and output ${output}`}>
        {/* supply rails */}
        <text x="214" y="16" className="inv-text inv-text--strong" textAnchor="middle">VDD</text>
        <text x="214" y="324" className="inv-text inv-text--strong" textAnchor="middle">GND</text>

        {/* VDD to PMOS to output */}
        <path className={`inv-wire ${pmosOn ? 'is-hot' : ''}`} d="M214 24V60M214 120V162" />
        {/* output to NMOS to GND */}
        <path className={`inv-wire ${nmosOn ? 'is-hot' : ''}`} d="M214 162V200M214 260V300" />
        {/* output tap */}
        <path className={`inv-wire ${output ? 'is-hot' : ''}`} d="M214 162H300" />
        <circle cx="214" cy="162" r="5" fill={output ? '#ffb347' : '#43382b'} />

        {/* input and gates */}
        <path className={`inv-wire ${input ? 'is-hot' : ''}`} d="M24 162H120M120 90V230M120 90H164M120 230H164" />

        {/* transistors */}
        <rect className={`inv-fet ${pmosOn ? 'is-on' : ''}`} x="164" y="60" width="100" height="60" rx="6" />
        <text x="214" y="86" className="inv-text inv-text--strong" textAnchor="middle">PMOS</text>
        <text x="214" y="106" className="inv-text" textAnchor="middle">{pmosOn ? 'conducting' : 'off'}</text>

        <rect className={`inv-fet ${nmosOn ? 'is-on' : ''}`} x="164" y="200" width="100" height="60" rx="6" />
        <text x="214" y="226" className="inv-text inv-text--strong" textAnchor="middle">NMOS</text>
        <text x="214" y="246" className="inv-text" textAnchor="middle">{nmosOn ? 'conducting' : 'off'}</text>

        {/* labels */}
        <text x="24" y="148" className="inv-text">In</text>
        <text x="24" y="190" className="inv-bit">{input}</text>
        <text x="300" y="148" className="inv-text" textAnchor="end">Out</text>
        <text x="300" y="190" className="inv-bit" textAnchor="end">{output}</text>
      </svg>
      <div className="inverter__row">
        <figcaption className="inverter__caption">A CMOS inverter, the simplest gate inside a chip. Flip the input to see the output invert.</figcaption>
        <button
          type="button"
          className="btn inverter__toggle"
          aria-pressed={input === 1}
          onClick={() => setInput((v) => (v ? 0 : 1))}
        >
          Input: {input}
        </button>
      </div>
    </figure>
  )
}

==============================================================================
FILE: src/components/Loader.jsx
==============================================================================
import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const PINS = [
  'M52 8v14', 'M72 8v14', 'M92 8v14', 'M52 98v14', 'M72 98v14', 'M92 98v14',
  'M8 38h14', 'M8 60h14', 'M8 82h14', 'M122 38h14', 'M122 60h14', 'M122 82h14',
]

export default function Loader({ onDone }) {
  const reduce = useReducedMotion()
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const total = reduce ? 400 : 1900
    const start = performance.now()
    let raf
    const tick = (now) => {
      const p = Math.min(1, (now - start) / total)
      setProgress(p)
      if (p < 1) raf = requestAnimationFrame(tick)
      else setTimeout(onDone, reduce ? 0 : 250)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [onDone, reduce])

  const lit = Math.floor(progress * PINS.length)

  return (
    <motion.div
      className="loader"
      role="status"
      aria-label="Loading portfolio"
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      style={{ clipPath: 'inset(0 0 0% 0)' }}
    >
      <div className="loader__box">
        <svg className="loader__chip" viewBox="0 0 144 120" aria-hidden="true">
          {PINS.map((d, i) => (
            <path key={d} d={d} className={`loader__pin ${i < lit ? 'is-on' : ''}`} />
          ))}
          <rect className="loader__die" x="22" y="22" width="100" height="76" rx="6" />
          <path d="M60 74l12-26 12 26" fill="none" stroke="#ffb347" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M65 66h14" stroke="#ffb347" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div className="loader__meter">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
        <p className="loader__text">{progress < 1 ? `powering up ${Math.round(progress * 100)}%` : 'ready'}</p>
      </div>
    </motion.div>
  )
}

==============================================================================
FILE: src/components/Navbar.jsx
==============================================================================
import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { FileText, Menu, X } from 'lucide-react'
import { profile } from '../data/content'

export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.2 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('is-locked', open)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav__inner">
          <a href="#top" className="nav__brand" aria-label="Sainidith R, back to top">
            Sainidith<b>.</b>R
          </a>
          <nav className="nav__links" aria-label="Primary">
            {SECTIONS.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={`nav__link ${active === s.id ? 'is-active' : ''}`}>
                {s.label}
              </a>
            ))}
            <a className="btn nav__resume" href={profile.resume} target="_blank" rel="noopener noreferrer">
              <FileText size={16} aria-hidden="true" /> Resume
            </a>
          </nav>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <motion.div className="nav__progress" style={{ scaleX: progress }} />
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {SECTIONS.map((s, i) => (
              <motion.a
                key={s.id}
                href={`#${s.id}`}
                className={`menu__link ${active === s.id ? 'is-active' : ''}`}
                onClick={() => setOpen(false)}
                initial={{ x: -28, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.06 * i + 0.08, duration: 0.4 }}
              >
                {s.label}
              </motion.a>
            ))}
            <motion.a
              className="btn btn--primary menu__resume"
              href={profile.resume}
              target="_blank" rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <FileText size={16} aria-hidden="true" /> View resume
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}

==============================================================================
FILE: src/components/Projects.jsx
==============================================================================
import { projects } from '../data/content'
import SectionTitle from './SectionTitle'
import TiltCard from './TiltCard'

function Project({ p }) {
  const body = (
    <>
      <div>
        <span className={`project__badge ${p.featured ? '' : 'project__badge--plain'}`}>{p.badge}</span>
        <h3 className="project__title">{p.title}</h3>
        <p className="project__context">{p.context}</p>
        <p className="project__summary">{p.summary}</p>
      </div>
      <ul className="project__points">
        {p.points.map((pt) => (
          <li key={pt}>{pt}</li>
        ))}
      </ul>
      <ul className="project__tags" aria-label="Technologies">
        {p.tags.map((t) => (
          <li key={t} className="tag">
            {t}
          </li>
        ))}
      </ul>
    </>
  )
  return (
    <div className={`project ${p.featured ? 'project--featured' : ''}`}>
      <TiltCard>{body}</TiltCard>
    </div>
  )
}

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="section__inner">
        <SectionTitle>Projects</SectionTitle>
        <div className="projects__grid">
          {projects.map((p) => (
            <Project key={p.id} p={p} />
          ))}
        </div>
        <p className="projects__note">All three were built and presented with my team.</p>
      </div>
    </section>
  )
}

==============================================================================
FILE: src/components/SectionTitle.jsx
==============================================================================
import { motion } from 'framer-motion'

// Headline that slides up out of a mask when it scrolls into view.
// The heading itself is observed (not the clipped inner span), so wrapped
// multi-line titles still trigger.
export default function SectionTitle({ children }) {
  return (
    <motion.h2
      className="section__title"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
    >
      <span className="mask">
        <motion.span
          variants={{ hidden: { y: '110%' }, visible: { y: 0 } }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.span>
      </span>
    </motion.h2>
  )
}

==============================================================================
FILE: src/components/Skills.jsx
==============================================================================
import { motion } from 'framer-motion'
import { levelMeta, skillGroups } from '../data/content'
import SectionTitle from './SectionTitle'

function Skill({ item, index }) {
  const meta = levelMeta[item.level]
  return (
    <li className="skill">
      <div className="skill__head">
        <span className="skill__name">{item.name}</span>
        <span className="skill__level">{meta.label}</span>
      </div>
      <div className="skill__track" role="img" aria-label={`${item.name}: ${meta.label}`}>
        <motion.div
          className={`skill__fill ${item.level === 'learning' ? 'skill__fill--learning' : ''}`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: meta.fill }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 1.1, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </li>
  )
}

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="section__inner">
        <SectionTitle>Skills</SectionTitle>
        <div className="skills__grid">
          {skillGroups.map((g) => (
            <div key={g.title}>
              <h3 className="skill-group__title">{g.title}</h3>
              <ul>
                {g.items.map((item, i) => (
                  <Skill key={item.name} item={item} index={i} />
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="skills__note">
          Bars show where I am, not where I want to be. A solid bar means I have used it in projects. A dashed bar means I am still learning it.
        </p>
      </div>
    </section>
  )
}

==============================================================================
FILE: src/components/TiltCard.jsx
==============================================================================
import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export default function TiltCard({ children, className = '' }) {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const rx = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 })

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 8)
    rx.set((0.5 - py) * 8)
    ref.current.style.setProperty('--mx', `${px * 100}%`)
    ref.current.style.setProperty('--my', `${py * 100}%`)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ rotateX: rx, rotateY: ry }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="tilt__face">
        <div className="tilt__glare" aria-hidden="true" />
        {children}
      </div>
    </motion.div>
  )
}

==============================================================================
FILE: src/components/Timeline.jsx
==============================================================================
import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { timeline } from '../data/content'
import SectionTitle from './SectionTitle'

export default function Timeline() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 120, damping: 26 })

  return (
    <section className="section" id="journey" aria-labelledby="journey-title">
      <div className="section__inner">
        <SectionTitle>Hackathons and events so far</SectionTitle>
        <div className="timeline-wrap" ref={ref}>
          <div className="timeline__rail" aria-hidden="true">
            <motion.span style={{ scaleY: draw }} />
          </div>
          <ol className="timeline">
          {timeline.map((t) => (
            <li key={t.title} className={`tl-item ${t.highlight ? 'is-highlight' : ''}`}>
              <p className="tl-item__date">{t.date}</p>
              <div className="tl-item__body">
                <h3 className="tl-item__title">{t.title}</h3>
                <p className="tl-item__note">{t.note}</p>
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

==============================================================================
FILE: src/index.css
==============================================================================
/* ───────── Tokens: Silicon Noir ───────── */
:root {
  --die: #0a0907;
  --substrate: #12100d;
  --substrate-2: #181510;
  --line: #2b251d;
  --line-strong: #43382b;
  --copper: #c8793a;
  --amber: #ffb347;
  --amber-soft: #e8923f;
  --bone: #ece4d6;
  --dim: #a0968a;
  --faint: #6f675d;

  --font-display: 'Syne', system-ui, sans-serif;
  --font-body: 'IBM Plex Sans', system-ui, sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;

  --gutter: clamp(1.25rem, 5vw, 4rem);
  --max: 1160px;
  --radius: 6px;
  --nav-h: 68px;
  color-scheme: dark;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: calc(var(--nav-h) + 12px);
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
  background: var(--die);
  color: var(--bone);
  font-family: var(--font-body);
  font-size: 1.0625rem;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

body.is-locked {
  overflow: hidden;
}

img,
svg {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
  text-decoration: none;
}

h1,
h2,
h3,
p,
ul {
  margin: 0;
}

ul {
  padding: 0;
  list-style: none;
}

:focus-visible {
  outline: 2px solid var(--amber);
  outline-offset: 3px;
  border-radius: 3px;
}

::selection {
  background: var(--copper);
  color: var(--die);
}

.skip-link {
  position: fixed;
  left: 1rem;
  top: -4rem;
  z-index: 200;
  background: var(--amber);
  color: var(--die);
  padding: 0.6rem 1rem;
  border-radius: var(--radius);
  font-weight: 600;
  transition: top 0.2s;
}
.skip-link:focus {
  top: 1rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

/* ───────── Layout ───────── */
.circuit-canvas {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;
}

.page {
  position: relative;
  z-index: 1;
}

.section {
  padding: clamp(4.5rem, 10vw, 8rem) var(--gutter);
}

.section__inner {
  max-width: var(--max);
  margin: 0 auto;
}

.section__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  margin-bottom: clamp(2rem, 5vw, 3.5rem);
}

.mask {
  display: block;
  overflow: hidden;
  padding-bottom: 0.12em;
}

.mask > span {
  display: block;
}

/* ───────── Buttons ───────── */
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font: 600 0.95rem/1 var(--font-body);
  padding: 0.95rem 1.35rem;
  border-radius: var(--radius);
  border: 1px solid var(--line-strong);
  color: var(--bone);
  background: transparent;
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s, color 0.2s, transform 0.2s;
}
.btn:hover {
  border-color: var(--amber);
  color: var(--amber);
}
.btn--primary {
  background: var(--amber);
  border-color: var(--amber);
  color: var(--die);
}
.btn--primary:hover {
  background: var(--bone);
  border-color: var(--bone);
  color: var(--die);
}

/* ───────── Loader ───────── */
.loader {
  position: fixed;
  inset: 0;
  z-index: 300;
  background: var(--die);
  display: grid;
  place-items: center;
}
.loader__box {
  display: grid;
  gap: 1.75rem;
  justify-items: center;
}
.loader__chip {
  width: clamp(120px, 28vw, 168px);
  height: auto;
}
.loader__pin {
  stroke: var(--line-strong);
  stroke-width: 3;
  stroke-linecap: round;
  transition: stroke 0.25s, filter 0.25s;
}
.loader__pin.is-on {
  stroke: var(--amber);
  filter: drop-shadow(0 0 5px rgba(255, 179, 71, 0.8));
}
.loader__die {
  fill: var(--substrate);
  stroke: var(--copper);
  stroke-width: 2.5;
}
.loader__meter {
  width: 200px;
  height: 2px;
  background: var(--line);
  overflow: hidden;
}
.loader__meter > span {
  display: block;
  height: 100%;
  background: var(--amber);
  transform-origin: left;
}
.loader__text {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--dim);
}

/* ───────── Cursor ───────── */
.cursor-ring,
.cursor-dot {
  position: fixed;
  top: 0;
  left: 0;
  pointer-events: none;
  z-index: 250;
  border-radius: 50%;
  opacity: 0;
  will-change: transform;
}
.cursor-ring {
  width: 38px;
  height: 38px;
  margin: -19px 0 0 -19px;
  border: 1px solid rgba(255, 179, 71, 0.55);
  transition: width 0.2s, height 0.2s, margin 0.2s, background 0.2s, opacity 0.3s;
}
.cursor-ring.is-hover {
  width: 62px;
  height: 62px;
  margin: -31px 0 0 -31px;
  background: rgba(255, 179, 71, 0.1);
}
.cursor-dot {
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  background: var(--amber);
  box-shadow: 0 0 10px var(--amber);
  transition: opacity 0.3s;
}
.cursor-ring.is-visible,
.cursor-dot.is-visible {
  opacity: 1;
}

/* ───────── Navbar ───────── */
.nav {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  height: var(--nav-h);
  display: flex;
  align-items: center;
  padding: 0 var(--gutter);
  transition: background 0.3s, border-color 0.3s, backdrop-filter 0.3s;
  border-bottom: 1px solid transparent;
}
.nav.is-scrolled {
  background: rgba(10, 9, 7, 0.78);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom-color: var(--line);
}
.nav__inner {
  max-width: var(--max);
  width: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}
.nav__brand {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.2rem;
  letter-spacing: -0.01em;
}
.nav__brand b {
  color: var(--amber);
}
.nav__links {
  display: none;
  align-items: center;
  gap: 2rem;
}
.nav__link {
  font-size: 0.95rem;
  color: var(--dim);
  position: relative;
  padding: 0.3rem 0;
  transition: color 0.2s;
}
.nav__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1px;
  background: var(--amber);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s;
}
.nav__link:hover,
.nav__link.is-active {
  color: var(--bone);
}
.nav__link.is-active::after,
.nav__link:hover::after {
  transform: scaleX(1);
}
.nav__resume {
  padding: 0.6rem 1rem;
  font-size: 0.88rem;
}
.nav__toggle {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: transparent;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius);
  color: var(--bone);
  cursor: pointer;
}
.nav__progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: linear-gradient(90deg, var(--copper), var(--amber));
  transform-origin: left;
}

.menu {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: var(--die);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  padding: calc(var(--nav-h) + 2rem) var(--gutter) 2rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}
.menu__link {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.5rem, 6.4vw, 2.5rem);
  line-height: 1.2;
  padding: 0.4rem 0;
  border-bottom: 1px solid var(--line);
}
.menu__link.is-active {
  color: var(--amber);
}
.menu__resume {
  margin-top: 1.5rem;
  align-self: flex-start;
}

@media (min-width: 900px) {
  .nav__links {
    display: flex;
  }
  .nav__toggle {
    display: none;
  }
}

/* ───────── Hero ───────── */
.hero {
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding: calc(var(--nav-h) + 2.5rem) var(--gutter) 4rem;
}
.hero__grid {
  max-width: var(--max);
  width: 100%;
  margin: 0 auto;
  display: grid;
  gap: 3rem;
  align-items: center;
}
.hero__who {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  margin-bottom: 1.75rem;
}
.hero__photo {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--copper);
  box-shadow: 0 0 0 4px rgba(200, 121, 58, 0.15);
}
.hero__role {
  font-size: 0.95rem;
  color: var(--dim);
  line-height: 1.4;
}
.hero__role strong {
  display: block;
  color: var(--bone);
  font-weight: 500;
}
.hero__name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.5rem, 10.5vw, 5rem);
  line-height: 0.95;
  letter-spacing: -0.035em;
  margin-bottom: 1.5rem;
  background: linear-gradient(180deg, #fff2dc 0%, var(--amber) 55%, var(--copper) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.hero__name .word {
  display: inline-block;
  white-space: nowrap;
}
.hero__name .word + .word {
  margin-left: 0.28em;
}
.hero__name .char {
  display: inline-block;
}
.hero__headline {
  font-size: clamp(1.15rem, 2.2vw, 1.5rem);
  line-height: 1.4;
  color: var(--bone);
  max-width: 28ch;
  margin-bottom: 1rem;
}
.hero__intro {
  color: var(--dim);
  max-width: 52ch;
  margin-bottom: 2rem;
}
.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

@media (min-width: 980px) {
  .hero__grid {
    grid-template-columns: 1.2fr 0.8fr;
    gap: 4rem;
  }
}

/* CMOS inverter widget */
.inverter {
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: linear-gradient(160deg, var(--substrate-2), var(--substrate));
  padding: 1.25rem 1.25rem 1.4rem;
  box-shadow: 0 30px 80px -30px rgba(200, 121, 58, 0.35);
}
.inverter__svg {
  width: 100%;
  height: auto;
}
.inv-wire {
  stroke: var(--line-strong);
  stroke-width: 3;
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: stroke 0.35s, filter 0.35s;
}
.inv-wire.is-hot {
  stroke: var(--amber);
  filter: drop-shadow(0 0 4px rgba(255, 179, 71, 0.75));
}
.inv-fet {
  fill: var(--substrate);
  stroke: var(--line-strong);
  stroke-width: 2;
  transition: fill 0.35s, stroke 0.35s;
}
.inv-fet.is-on {
  fill: rgba(255, 179, 71, 0.14);
  stroke: var(--amber);
}
.inv-text {
  font-family: var(--font-mono);
  font-size: 13px;
  fill: var(--dim);
}
.inv-text--strong {
  fill: var(--bone);
  font-size: 15px;
}
.inv-bit {
  font-family: var(--font-mono);
  font-size: 20px;
  fill: var(--amber);
}
.inverter__row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  margin-top: 0.75rem;
}
.inverter__caption {
  font-size: 0.9rem;
  color: var(--dim);
  max-width: 30ch;
  line-height: 1.45;
}
.inverter__toggle {
  min-width: 128px;
  justify-content: center;
  font-family: var(--font-mono);
}

/* ───────── About ───────── */
.about__grid {
  display: grid;
  gap: 3rem;
}
.about__text p {
  color: var(--dim);
  max-width: 58ch;
}
.about__text p + p {
  margin-top: 1.1rem;
}
.facts {
  border-top: 1px solid var(--line-strong);
}
.fact {
  display: grid;
  gap: 0.15rem;
  padding: 1rem 0;
  border-bottom: 1px solid var(--line);
}
.fact dt {
  font-size: 0.88rem;
  color: var(--faint);
}
.fact dd {
  margin: 0;
  color: var(--bone);
}
.facts {
  margin: 0;
}
@media (min-width: 900px) {
  .about__grid {
    grid-template-columns: 1fr 1fr;
    gap: 5rem;
  }
  .fact {
    grid-template-columns: 8.5rem 1fr;
    gap: 1.5rem;
  }
}

/* ───────── Skills ───────── */
.skills__grid {
  display: grid;
  gap: 3rem 4rem;
}
.skill-group__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.2rem;
  margin-bottom: 1.25rem;
  color: var(--amber-soft);
}
.skill {
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
}
.skill__head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
  margin-bottom: 0.6rem;
}
.skill__name {
  font-weight: 500;
}
.skill__level {
  font-size: 0.88rem;
  color: var(--dim);
}
.skill__track {
  height: 4px;
  background: var(--line);
  border-radius: 2px;
  overflow: hidden;
}
.skill__fill {
  height: 100%;
  width: 100%;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--copper), var(--amber));
  transform-origin: left;
}
.skill__fill--learning {
  background: repeating-linear-gradient(90deg, var(--copper) 0 6px, transparent 6px 10px);
}
.skills__note {
  margin-top: 2.5rem;
  color: var(--faint);
  font-size: 0.92rem;
  max-width: 60ch;
}
@media (min-width: 760px) {
  .skills__grid {
    grid-template-columns: 1fr 1fr;
  }
}

/* ───────── Projects ───────── */
.projects__grid {
  display: grid;
  gap: 1.5rem;
}
.tilt {
  position: relative;
  transform-style: preserve-3d;
  perspective: 1000px;
}
.tilt__face {
  position: relative;
  height: 100%;
  border: 1px solid var(--line-strong);
  border-radius: 10px;
  background: linear-gradient(165deg, var(--substrate-2), var(--substrate));
  padding: clamp(1.4rem, 3vw, 2.25rem);
  overflow: hidden;
  transition: border-color 0.3s;
}
.tilt:hover .tilt__face {
  border-color: var(--copper);
}
.tilt__glare {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s;
  background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 179, 71, 0.13), transparent 60%);
}
.tilt:hover .tilt__glare {
  opacity: 1;
}
.project__badge {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--die);
  background: var(--amber);
  padding: 0.3rem 0.7rem;
  border-radius: 3px;
  margin-bottom: 1rem;
}
.project__badge--plain {
  background: transparent;
  color: var(--amber);
  border: 1px solid var(--copper);
}
.project__title {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  line-height: 1.1;
  letter-spacing: -0.015em;
  margin-bottom: 0.4rem;
}
.project--featured .project__title {
  font-size: clamp(2rem, 4.5vw, 3.2rem);
}
.project__context {
  color: var(--faint);
  font-size: 0.92rem;
  margin-bottom: 1.1rem;
}
.project__summary {
  color: var(--dim);
  max-width: 60ch;
}
.project__points {
  margin-top: 1.1rem;
  display: grid;
  gap: 0.5rem;
}
.project__points li {
  position: relative;
  padding-left: 1.2rem;
  color: var(--bone);
  font-size: 0.97rem;
}
.project__points li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.7em;
  width: 7px;
  height: 2px;
  background: var(--amber);
}
.project__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.5rem;
}
.tag {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--amber-soft);
  border: 1px solid var(--line-strong);
  padding: 0.25rem 0.6rem;
  border-radius: 3px;
}
.projects__note {
  margin-top: 1.75rem;
  color: var(--faint);
  font-size: 0.92rem;
}

@media (min-width: 900px) {
  .projects__grid {
    grid-template-columns: 1fr 1fr;
  }
  .project--featured {
    grid-column: 1 / -1;
  }
  .project--featured .tilt__face {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 3rem;
    align-items: start;
  }
  .project--featured .project__points {
    margin-top: 0;
    padding-top: 0.4rem;
  }
  .project--featured .project__tags {
    grid-column: 1 / -1;
    margin-top: 0;
  }
}

/* ───────── Timeline ───────── */
.timeline-wrap {
  position: relative;
}
.timeline {
  position: relative;
  padding-left: 1.75rem;
}
.timeline__rail {
  position: absolute;
  left: 5px;
  top: 6px;
  bottom: 6px;
  width: 2px;
  background: var(--line);
}
.timeline__rail > span {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, var(--amber), var(--copper));
  transform-origin: top;
}
.tl-item {
  position: relative;
  padding-bottom: 2.1rem;
}
.tl-item:last-child {
  padding-bottom: 0;
}
.tl-item::before {
  content: '';
  position: absolute;
  left: calc(-1.75rem + 0px);
  top: 0.55rem;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--die);
  border: 2px solid var(--copper);
}
.tl-item.is-highlight::before {
  background: var(--amber);
  border-color: var(--amber);
  box-shadow: 0 0 14px rgba(255, 179, 71, 0.7);
}
.tl-item__date {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--amber-soft);
}
.tl-item__title {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: 1.2rem;
  line-height: 1.3;
  margin: 0.2rem 0 0.25rem;
}
.tl-item.is-highlight .tl-item__title {
  color: var(--amber);
}
.tl-item__note {
  color: var(--dim);
  max-width: 62ch;
  font-size: 0.98rem;
}
@media (min-width: 760px) {
  .timeline {
    padding-left: 0;
  }
  .timeline__rail {
    left: 12.5rem;
  }
  .tl-item {
    display: grid;
    grid-template-columns: 12.5rem 1fr;
    column-gap: 2.75rem;
  }
  .tl-item::before {
    left: calc(12.5rem - 5px);
    top: 0.6rem;
  }
  .tl-item__date {
    padding-top: 0.35rem;
    text-align: right;
    padding-right: 0.75rem;
  }
  .tl-item__body {
    padding-left: 0;
  }
}

/* ───────── Certifications ───────── */
.certs {
  border-top: 1px solid var(--line-strong);
}
.cert {
  display: grid;
  gap: 0.25rem;
  padding: 1.15rem 0;
  border-bottom: 1px solid var(--line);
  transition: background 0.25s, padding 0.25s;
}
.cert:hover {
  background: rgba(255, 179, 71, 0.04);
  padding-left: 0.75rem;
}
.cert__name {
  font-weight: 500;
}
.cert__issuer {
  color: var(--dim);
  font-size: 0.95rem;
}
.cert__date {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--amber-soft);
}
@media (min-width: 760px) {
  .cert {
    grid-template-columns: 1.5fr 1fr auto;
    align-items: baseline;
    gap: 2rem;
  }
}

/* ───────── Contact ───────── */
.contact {
  text-align: left;
}
.contact__lead {
  color: var(--dim);
  max-width: 52ch;
  margin-bottom: 2rem;
}
.contact__mail {
  display: inline-block;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.4rem, 5.4vw, 3.4rem);
  letter-spacing: -0.02em;
  line-height: 1.15;
  word-break: break-word;
  background: linear-gradient(90deg, var(--bone), var(--amber));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  padding-bottom: 0.15em;
  border-bottom: 2px solid var(--copper);
  transition: border-color 0.2s;
}
.contact__mail:hover {
  border-color: var(--amber);
}
.contact__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.5rem;
}
.toast {
  position: fixed;
  left: 50%;
  bottom: 1.75rem;
  transform: translateX(-50%);
  z-index: 150;
  background: var(--amber);
  color: var(--die);
  font-weight: 600;
  padding: 0.7rem 1.1rem;
  border-radius: var(--radius);
}

/* ───────── Footer ───────── */
.footer {
  border-top: 1px solid var(--line);
  padding: 2rem var(--gutter);
  color: var(--faint);
  font-size: 0.9rem;
}
.footer__inner {
  max-width: var(--max);
  margin: 0 auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
}

/* ───────── Reduced motion ───────── */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}

@media (pointer: coarse) {
  .cursor-ring,
  .cursor-dot {
    display: none;
  }
}