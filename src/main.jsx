import React from 'react'
import { createRoot } from 'react-dom/client'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Atom, AudioLines, Code2,
  Github, Linkedin, Mail, Menu, MoveUpRight, Shield, Sparkles, X
} from 'lucide-react'
import './style.css'

const NAME = 'BHUPATI HEMAGIRISAI'
const ROLE = 'CYBER SECURITY ENTHUSIAST'
const links = [
  ['Origin', 'origin'], ['Skills', 'abilities'], ['Projects', 'work'],
  ['Research', 'research'], ['Experience', 'experience'], ['Certificates', 'certifications'],
  ['Education', 'education'], ['Contact', 'contact']
]

function CursorFX() {
  const dot = React.useRef(null)
  const ring = React.useRef(null)
  React.useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    let x = -100, y = -100, rx = -100, ry = -100, frame
    const move = e => { x = e.clientX; y = e.clientY }
    const tick = () => {
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`
      rx += (x-rx)*.16; ry += (y-ry)*.16
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`
      frame = requestAnimationFrame(tick)
    }
    window.addEventListener('pointermove', move)
    tick()
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(frame) }
  }, [])
  return <><div className="cursor-dot" ref={dot}/><div className="cursor-ring" ref={ring}/></>
}

function Intro({ onEnter }) {
  return <motion.main className="intro-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.025 }} transition={{ duration: .65 }}>
    <div className="intro-grain"/>
    <div className="intro-topline"><span>BH / MULTIVERSE ARCHIVE</span><span>EARTH — 0612 <i className="live-dot"/></span></div>
    <div className="intro-layout">
      <section className="intro-copy">
        <div className="issue-label"><span>NEW IDENTITY FILE</span><b>NO. 001 / 2026</b></div>
        <p className="intro-kicker"><span className="slash">///</span> AN UNDISCOVERED SIGNAL HAS ENTERED THE GRID</p>
        <h1 className="intro-name" aria-label={NAME}><span>BHUPATI</span><span className="name-outline">HEMAGIRISAI</span></h1>
        <div className="intro-role"><span className="role-mark"><Shield size={18}/></span><span>CYBER SECURITY<br/>ENTHUSIAST</span><span className="role-line"/></div>
        <p className="intro-description">Curiosity is the entry point.<br/>Security is the mission.</p>
        <button className="enter-button" onClick={onEnter}>
          <span className="entry-target" aria-hidden="true">
            <span className="entry-reticle entry-reticle-outer"/>
            <span className="entry-reticle entry-reticle-inner"/>
            <span className="entry-bracket entry-bracket-tl"/>
            <span className="entry-bracket entry-bracket-tr"/>
            <span className="entry-bracket entry-bracket-bl"/>
            <span className="entry-bracket entry-bracket-br"/>
            <span className="enter-icon"><ArrowUpRight size={21}/></span>
          </span>
          <span className="enter-label">ENTER THE VERSE</span>
          <small>INITIATE EXPERIENCE</small>
        </button>
      </section>
      <section className="intro-art" aria-label="Portrait and digital multiverse artwork">
        <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
        <div className="vertical-code">01001000 / 01000001 / 01000011 / 01001011</div>
        <div className="portrait-frame">
          <div className="portrait-top"><span>SUBJECT DETECTED</span><span>● LIVE</span></div>
          <img src="/bhupati-profile.webp" alt="Bhupati Hemagirisai"/>
          <div className="portrait-bottom"><span>BH / 001</span><span>IDENTITY VERIFIED</span></div>
        </div>
        <div className="comet-field" aria-hidden="true">
          <i className="comet comet-one"/><i className="comet comet-two"/><i className="comet comet-three"/>
          <i className="comet comet-four"/><i className="comet comet-five"/>
          <i className="particle particle-one"/><i className="particle particle-two"/>
          <i className="particle particle-three"/><i className="particle particle-four"/>
          <i className="particle particle-five"/><i className="particle particle-six"/>
        </div>
        <div className="art-stamp" aria-label="The Verse is yours">
          <span>THE</span><b>VERSE</b><small>IS YOURS</small>
        </div>
        <div className="coordinate coord-a">16° 30' N<br/>80° 38' E</div>
        <div className="coordinate coord-b">SIGNAL<br/>STABLE_</div>
        <div className="burst burst-a">✳</div><div className="burst burst-b">✳</div>
      </section>
    </div>
    <div className="intro-bottom"><span>SCROLL IS OPTIONAL — THE STORY STARTS HERE</span><span>DESIGNED TO BREAK THE FRAME <b>↗</b></span></div>
    <div className="side-issue">DIGITAL IDENTITY / PERSONAL ARCHIVE / EST. 2026</div>
  </motion.main>
}

function PanelLabel({ number, children, tone = 'red' }) {
  return <div className={`panel-label ${tone}`}><span>{number}</span><b>{children}</b></div>
}

function App() {
  const [entered, setEntered] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [active, setActive] = React.useState('origin')

  React.useEffect(() => {
    const onScroll = () => {
      const found = links.map(x => document.getElementById(x[1])).filter(Boolean)
        .filter(el => el.getBoundingClientRect().top < 170).at(-1)
      if (found) setActive(found.id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const enter = () => {
    setEntered(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return <div className="app-shell">
    <CursorFX/>
    <AnimatePresence>{!entered && <Intro onEnter={enter}/>}</AnimatePresence>
    {entered && <motion.div className="portfolio" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
      <header className="site-header">
        <a className="monogram" href="#origin">BH<span>✳</span></a>
        <div className="header-center"><span className="header-status"><i/> PORTFOLIO TRANSMISSION ACTIVE</span></div>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'main-nav open' : 'main-nav'}>
          {links.map(([label,id],i) => <a key={id} className={active===id?'active':''} href={`#${id}`} onClick={() => setMenuOpen(false)}><small>0{i+1}</small>{label}</a>)}
        </nav>
      </header>

      <main>
        <section className="home-stage" id="origin">
          <div className="home-side-note">A PERSONAL UNIVERSE<br/>OF CURIOSITY & CODE</div>
          <div className="home-main">
            <div className="home-copy">
              <div className="eyebrow"><span className="eyebrow-line"/> EARTH-0612 / IDENTITY FILE 001</div>
              <h2>NOT YOUR<br/><em>AVERAGE</em><br/>ORIGIN STORY<span className="title-star">✳</span></h2>
              <div className="home-nameplate"><span>THE PERSON BEHIND THE PIXELS</span><b>BHUPATI HEMAGIRISAI</b></div>
              <p className="home-summary">Final-year Integrated M.Tech student in Cybersecurity & Digital Forensics at SRMIST. Interested in penetration testing, network defense, digital forensics and building practical security solutions.</p>
              <a className="comic-cta" href="#work"><span>EXPLORE MY UNIVERSE</span><ArrowUpRight size={18}/></a>
            </div>
            <div className="home-portrait-wrap">
              <div className="portrait-backdrop"/>
              <div className="hero-photo"><img src="/bhupati-profile.webp" alt="Bhupati Hemagirisai"/></div>
              <div className="photo-caption"><span>FIG. 01</span><b>THE HUMAN<br/>BEHIND THE FIREWALL</b></div>
              <div className="photo-cross">✳</div>
              <div className="photo-coordinate">IDENTITY<br/>CONFIRMED_</div>
            </div>
          </div>
          <div className="home-bottomline"><span>SCROLL TO EXPLORE <ArrowDownRight size={16}/></span><span>CREATIVE MIND / SECURITY FOCUSED</span><span>BH — 001</span></div>
        </section>

        <section className="verse-section origin-section" id="abilities">
          <PanelLabel number="02" tone="green">TECHNICAL ABILITIES</PanelLabel>
          <div className="section-split">
            <div>
              <p className="micro-heading">THE TOOLS BEHIND THE THINKING</p>
              <h2 className="section-title">LEARN.<br/><span>TEST.</span><br/>SECURE.<br/><i>REPEAT.</i></h2>
            </div>
            <div className="section-copy">
              <div className="copy-index">[ SKILLS / 001 ]</div>
              <p>Final-year Integrated M.Tech student specializing in Cybersecurity and Digital Forensics, with hands-on exposure to security tools, network analysis and practical security testing.</p>
              <p>My interests include identifying vulnerabilities, understanding attacker techniques in controlled environments and strengthening systems through defensive security practices.</p>
              <div className="note-strip"><Shield size={17}/><span>SECURITY MINDED. FORENSICS FOCUSED.</span></div>
            </div>
          </div>

          <div className="detail-grid skills-grid">
            <article className="detail-card skill-card">
              <span className="detail-kicker">01 / PROGRAMMING</span>
              <h3>Programming</h3>
              <div className="skill-tags"><span>Python</span><span>C</span><span>C++</span><span>Java</span></div>
            </article>
            <article className="detail-card skill-card">
              <span className="detail-kicker">02 / SECURITY</span>
              <h3>Security & Systems</h3>
              <div className="skill-tags"><span>Penetration Testing</span><span>Linux</span><span>Operating Systems</span><span>Network Security</span><span>Digital Forensics</span></div>
            </article>
            <article className="detail-card skill-card">
              <span className="detail-kicker">03 / FOUNDATIONS</span>
              <h3>Core Concepts</h3>
              <div className="skill-tags"><span>DBMS</span><span>Object-Oriented Programming</span><span>Network Analysis</span></div>
            </article>
            <article className="detail-card skill-card">
              <span className="detail-kicker">04 / TOOLS</span>
              <h3>Security Toolkit</h3>
              <div className="skill-tags"><span>Nmap</span><span>OWASP ZAP</span><span>Metasploit</span><span>Hydra</span><span>Wireshark</span><span>Burp Suite</span><span>VeraCrypt</span><span>tcpdump</span></div>
            </article>
          </div>
        </section>

        <section className="verse-section work-section" id="work">
          <PanelLabel number="03" tone="blue">PROJECT CASE FILES</PanelLabel>
          <div className="work-heading">
            <div><p className="micro-heading">SELECTED BUILDS / SECURITY INVESTIGATIONS</p><h2 className="section-title">THE<br/><i>WORK.</i></h2></div>
            <p className="work-intro">A collection of security, AI and computer-vision projects focused on practical problem-solving and real-world applications.</p>
          </div>
          <div className="case-grid">
            <article className="case-card case-large">
              <div className="case-meta"><span>CASE FILE / 001</span><span>AI + DIGITAL FORENSICS</span></div>
              <div className="case-art case-art-one"><span>AEGIS<br/>ASD</span><b>01</b></div>
              <div className="case-info"><div><small>FORENSIC HONEYPOT FRAMEWORK</small><h3>Aegis-ASD</h3></div><ArrowUpRight/></div>
              <p>Built an AI-enabled forensic honeypot authentication mechanism for edge devices using AdaFace facial recognition, ASD identity intelligence and deception-based authentication to detect identity impersonation while collecting forensic evidence.</p>
              <div className="project-tags"><span>AdaFace</span><span>AES-256</span><span>RBAC</span><span>Biometrics</span></div>
              <div className="project-metrics"><b>96.8% <small>authentication success</small></b><b>100% <small>fraud attempts identified</small></b><b>12 ms <small>approx. response time</small></b></div>
            </article>

            <article className="case-card case-small">
              <div className="case-meta"><span>CASE FILE / 002</span><span>COMPUTER VISION</span></div>
              <div className="case-art case-art-two"><span>VEHICLE<br/>CUT-IN</span><b>02</b></div>
              <div className="case-info"><div><small>AI-BASED DETECTION</small><h3>Vehicle Cut-in Detection</h3></div><ArrowUpRight/></div>
              <p>Developed a YOLOv5 model to detect vehicles merging from adjacent lanes. Converted IDD XML annotations into Pascal VOC format and fine-tuned the object-detection pipeline.</p>
              <div className="project-tags"><span>YOLOv5</span><span>IDD Dataset</span><span>Pascal VOC</span></div>
            </article>

            <article className="case-card case-small">
              <div className="case-meta"><span>CASE FILE / 003</span><span>MACHINE LEARNING</span></div>
              <div className="case-art case-art-three"><span>LOAN<br/>INTELLIGENCE</span><b>03</b></div>
              <div className="case-info"><div><small>RECOMMENDATION SYSTEM</small><h3>AI-based Loan Recommendation</h3></div><ArrowUpRight/></div>
              <p>Designed a supervised-learning recommendation system using Logistic Regression and Random Forest to evaluate historical loan data and suggest suitable loan options.</p>
              <div className="project-tags"><span>Python</span><span>Logistic Regression</span><span>Random Forest</span></div>
            </article>

            <article className="case-card case-small">
              <div className="case-meta"><span>CASE FILE / 004</span><span>NETWORK SECURITY</span></div>
              <div className="case-art case-art-four"><span>NETWORK<br/>DEFENSE</span><b>04</b></div>
              <div className="case-info"><div><small>REAL-TIME ANOMALY DETECTION</small><h3>Network Intrusion Detection System</h3></div><ArrowUpRight/></div>
              <p>Developed and deployed a Python-based NIDS using TensorFlow and Scapy, with tcpdump packet capture and systemd service integration on Ubuntu for automated monitoring and logging.</p>
              <div className="project-tags"><span>TensorFlow</span><span>Scapy</span><span>tcpdump</span><span>Ubuntu</span></div>
            </article>
          </div>
          <div className="archive-footer"><span>FOUR PROJECT FILES / ARCHIVE UPDATED</span><span>•••</span></div>
        </section>

        <section className="verse-section research-section" id="research">
          <PanelLabel number="04" tone="violet">FIELD NOTES</PanelLabel>
          <div className="research-layout">
            <div><p className="micro-heading">QUESTIONS LEAD TO DISCOVERY</p><h2 className="section-title">FOLLOW<br/>THE <i>GLITCH.</i></h2></div>
            <div className="research-note">
              <span className="note-number">RESEARCH / INTEREST AREAS</span>
              <h3>SECURITY THROUGH INVESTIGATION</h3>
              <p>Exploring cybersecurity and digital forensics through network intrusion detection, vulnerability assessment, identity impersonation detection, forensic evidence collection and AI-assisted security systems.</p>
              <div className="note-bottom"><span>FIELD JOURNAL / BH-001</span><AudioLines size={19}/></div>
            </div>
          </div>
        </section>

        <section className="verse-section journey-section" id="experience">
          <PanelLabel number="05" tone="green">EXPERIENCE & LEADERSHIP</PanelLabel>
          <p className="micro-heading">LEARNING BY DOING. LEADING BY EXAMPLE.</p>
          <h2 className="section-title">FIELD<br/><i>EXPERIENCE.</i></h2>
          <div className="detail-grid experience-grid">
            <article className="detail-card experience-card">
              <span className="detail-kicker">JUNE 2024 · INTERNSHIP</span>
              <h3>Cybersecurity Intern</h3>
              <h4>Shadow Fox</h4>
              <ul>
                <li>Conducted network vulnerability scans using Nmap.</li>
                <li>Performed directory brute-forcing for web application security testing.</li>
                <li>Analysed intercepted network traffic and credentials using Wireshark.</li>
                <li>Demonstrated encryption and decryption with VeraCrypt.</li>
                <li>Created reverse-shell payloads using Metasploit in controlled environments.</li>
              </ul>
            </article>
            <article className="detail-card experience-card">
              <span className="detail-kicker">JUNE 2025 – PRESENT · LEADERSHIP</span>
              <h3>Secretary – Campus Discipline</h3>
              <h4>Directorate of Student Affairs · SRMIST</h4>
              <p>Recognized with the Convenor – Discipline position for dedication, leadership and management in guiding the discipline team and supporting safe, well-organized university programmes and events.</p>
            </article>
          </div>
        </section>

        <section className="verse-section research-section" id="certifications">
          <PanelLabel number="06" tone="violet">CREDENTIAL ARCHIVE</PanelLabel>
          <p className="micro-heading">CONTINUOUS LEARNING / VERIFIED KNOWLEDGE</p>
          <h2 className="section-title">SKILLS<br/><i>IN PROGRESS.</i></h2>
          <div className="detail-grid credential-grid">
            <article className="detail-card credential-card"><span>01 / CRYPTOGRAPHY</span><h3>Cryptography I</h3><p>Stanford University · Coursera</p></article>
            <article className="detail-card credential-card"><span>02 / NETWORK SECURITY</span><h3>Network Security Fundamentals</h3><p>Palo Alto Networks</p></article>
            <article className="detail-card credential-card"><span>03 / CYBERSECURITY</span><h3>Fortinet Certified Associate in Cybersecurity</h3><p>Fortinet</p></article>
            <article className="detail-card credential-card"><span>04 / CLOUD & FOUNDATIONS</span><h3>Oracle Cloud Infrastructure Foundations Associate</h3><p>Oracle</p></article>
            <article className="detail-card credential-card"><span>05 / SECURITY ANALYSIS</span><h3>TATA Cyber Security Analyst Simulation</h3><p>Forage</p></article>
            <article className="detail-card credential-card"><span>06 / ETHICAL HACKING</span><h3>Ethical Hacker</h3><p>Cisco Networking Academy</p></article>
          </div>
        </section>

        <section className="verse-section journey-section" id="education">
          <PanelLabel number="07" tone="green">EDUCATION</PanelLabel>
          <p className="micro-heading">THE FOUNDATION OF THE JOURNEY</p>
          <h2 className="section-title">BUILT ON<br/><i>KNOWLEDGE.</i></h2>
          <div className="detail-grid education-grid">
            <article className="detail-card education-card">
              <span className="detail-kicker">2022 – PRESENT · CHENNAI</span>
              <h3>Integrated M.Tech in CSE</h3>
              <h4>Cybersecurity & Digital Forensics</h4>
              <p>SRM Institute of Science and Technology</p>
              <strong>CGPA: 8.52 / 10</strong>
            </article>
            <article className="detail-card education-card">
              <span className="detail-kicker">2020 – 2022 · VIJAYAWADA</span>
              <h3>Intermediate (+2)</h3>
              <h4>MPC</h4>
              <p>Narayana Junior College</p>
              <strong>Percentage: 77.2%</strong>
            </article>
            <article className="detail-card education-card">
              <span className="detail-kicker">2019 – 2020 · GUDLAVALLERU</span>
              <h3>Class 10 · SSC</h3>
              <p>AANM & VVRSR High School</p>
              <strong>CGPA: 10.0</strong>
            </article>
          </div>
        </section>

        <section className="contact-stage" id="contact">
          <div className="contact-gridlines"/>
          <PanelLabel number="06" tone="orange">OPEN A PORTAL</PanelLabel>
          <p className="micro-heading">THE MULTIVERSE IS BETTER CONNECTED</p>
          <h2>LET'S MAKE<br/><span>AN IMPACT.</span></h2>
          <p className="contact-sub">Have an idea, opportunity or collaboration in mind?<br/>Let's connect and build something meaningful.</p>
          <a className="contact-cta" href="mailto:hemagirisai1124@gmail.com">HEMAGIRISAI1124@GMAIL.COM <MoveUpRight size={19}/></a>
          <div className="contact-links">
            <a href="tel:+919381957193">+91 93819 57193</a>
            <a href="https://www.linkedin.com/in/hemagirisaib" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          </div>
          <div className="contact-footer"><span>BHUPATI HEMAGIRISAI</span><span>CYBER SECURITY & DIGITAL FORENSICS</span><span>VIJAYAWADA, INDIA · END TRANSMISSION_</span></div>
        </section>
      </main>
      <footer className="site-footer"><a className="monogram" href="#origin">BH<span>✳</span></a><span>AN ORIGINAL DIGITAL UNIVERSE · © 2026</span><a href="#origin">BACK TO TOP ↑</a></footer>
    </motion.div>}
  </div>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)