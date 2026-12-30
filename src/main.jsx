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
const PUBLIC_ASSET = (file) => `${import.meta.env.BASE_URL}${file}`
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
          <img src={PUBLIC_ASSET("bhupati-profile.webp")} alt="Bhupati Hemagirisai"/>
          <div className="portrait-bottom"><span>BH / 001</span><span>IDENTITY VERIFIED</span></div>
        </div>
        <div className="comet-field" aria-hidden="true">
          <i className="comet comet-one"/><i className="comet comet-two"/><i className="comet comet-three"/>
          <i className="comet comet-four"/><i className="comet comet-five"/>
          <i className="particle particle-one"/><i className="particle particle-two"/>
          <i className="particle particle-three"/><i className="particle particle-four"/>
          <i className="particle particle-five"/><i className="particle particle-six"/>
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


const projectDetails = {
  aegis: {
    number: 'CASE FILE / 001',
    category: 'AI + DIGITAL FORENSICS',
    title: 'Aegis-ASD',
    subtitle: 'A Forensic Honeypot Framework for Impersonation Detection using AdaFace',
    summary: 'A research-oriented forensic honeypot framework designed to identify identity impersonation attempts through facial-recognition-assisted authentication and to support evidence-aware investigation.',
    aim: 'Explore a deception-aware authentication approach that can help detect impersonation attempts while retaining useful forensic traces for subsequent analysis.',
    objectives: [
      'Apply AdaFace-based facial recognition as an identity verification component.',
      'Explore how honeypot-style deception can surface suspicious or unauthorised interaction.',
      'Record investigation-relevant events so suspicious activity can be reviewed.',
      'Consider secure access, role-based permissions and protected handling of collected evidence.'
    ],
    approach: [
      'Identity signal: use facial feature representation through the AdaFace research approach.',
      'Verification and deception: combine identity checks with a honeypot-oriented interaction path for suspicious activity.',
      'Forensic capture: preserve relevant event information for review and investigation.',
      'Evaluation: examine authentication behaviour and impersonation-detection outcomes in the project test setting.'
    ],
    stack: ['AdaFace', 'Facial Recognition', 'Forensic Honeypot', 'Identity Verification', 'Access Control'],
    outcome: 'The project was developed as a research contribution. Performance figures shown in earlier project material should be treated as project-reported experimental results, not independently audited benchmarks.',
    note: 'Research project and co-authored conference submission.'
  },
  chronos: {
    number: 'CASE FILE / 002',
    category: 'CROSS-ARTIFACT DIGITAL FORENSICS',
    title: 'CHRONOS',
    subtitle: 'A Cross-Artifact Forensic Intelligence Platform',
    summary: 'CHRONOS is designed to bring evidence from different digital sources into one normalized forensic workspace, then correlate related events to help investigators reconstruct an incident timeline.',
    aim: 'Reduce the fragmentation of digital investigations by connecting evidence across disk images, memory dumps, network captures, browser artefacts and operating-system logs.',
    objectives: [
      'Support ingestion of heterogeneous forensic evidence sources.',
      'Normalize extracted artefacts into a common evidence model.',
      'Correlate events using timestamps, file hashes, process identifiers, IP addresses and file paths.',
      'Reconstruct incident timelines and surface relationships across artefacts.',
      'Preserve evidence integrity and chain-of-custody information.'
    ],
    approach: [
      'Ingest: collect or import evidence from disk, memory, PCAP, browser and OS-log sources.',
      'Extract and normalize: transform tool-specific output into a consistent evidence schema.',
      'Integrity: calculate SHA-256 hashes and retain provenance information for evidence tracking.',
      'Correlate: match temporal and entity attributes across sources to identify related activity.',
      'Investigate: present linked artefacts and a consolidated timeline for analyst review.'
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'SHA-256', 'Forensic Tool Integration'],
    outcome: 'The intended outcome is a unified investigation workflow that makes cross-source relationships easier to inspect while maintaining evidence integrity. This is a project under development; capabilities are presented as the project design and implementation scope.'
  },
  resilience: {
    number: 'CASE FILE / 003',
    category: 'CYBERSECURITY LEARNING + PRACTICE',
    title: 'Cyber Resilience Toolkit',
    subtitle: 'Interactive CTF Practice and Ethical-Hacking Learning Repository',
    summary: 'A hands-on cybersecurity learning concept combining interactive Capture-the-Flag practice with a structured repository of guides for learning common ethical-hacking tools in controlled environments.',
    aim: 'Make practical security learning more approachable by connecting challenge-based practice with clear tool-learning material.',
    objectives: [
      'Provide a challenge-driven environment for practising cybersecurity concepts.',
      'Organize beginner-friendly learning references for commonly used security tools.',
      'Connect theory with practical, authorized lab exercises.',
      'Encourage responsible testing and ethical use of security knowledge.'
    ],
    approach: [
      'CTF practice: use challenge-style tasks to apply concepts and build problem-solving habits.',
      'Tool learning: organize guides and walkthrough material for Metasploit, Burp Suite and sqlmap.',
      'Learning progression: structure material so learners can move from concepts to guided practice.',
      'Responsible use: frame exercises for authorized labs and educational environments.'
    ],
    stack: ['CTF Challenges', 'Metasploit', 'Burp Suite', 'sqlmap', 'Ethical Hacking'],
    outcome: 'The project is positioned as a practical learning resource and repository. Specific hosting architecture, framework choices and completion status are not asserted here.'
  },
  vehicle: {
    number: 'CASE FILE / 004',
    category: 'COMPUTER VISION',
    title: 'Vehicle Cut-in Detection',
    subtitle: 'YOLOv5-Based Adjacent-Lane Vehicle Detection',
    summary: 'A computer-vision project focused on detecting vehicles that merge or cut into a lane from adjacent traffic lanes.',
    aim: 'Explore automated visual detection of vehicle cut-in behaviour as a component relevant to road-scene understanding and driver-assistance research.',
    objectives: [
      'Prepare labelled vehicle imagery for model training.',
      'Convert IDD XML annotations into Pascal VOC format for the selected workflow.',
      'Fine-tune a YOLOv5 object-detection model.',
      'Review model detections on road-scene imagery.'
    ],
    approach: [
      'Dataset preparation: process annotations and align them with the training format.',
      'Model training: fine-tune YOLOv5 on the prepared dataset.',
      'Detection review: inspect predictions for vehicles entering from adjacent lanes.',
      'Iteration: refine data preparation and model settings based on observed results.'
    ],
    stack: ['Python', 'YOLOv5', 'IDD Dataset', 'Pascal VOC', 'Computer Vision'],
    outcome: 'A model-training and detection workflow for the targeted vehicle cut-in scenario.'
  },
  loan: {
    number: 'CASE FILE / 005',
    category: 'MACHINE LEARNING',
    title: 'AI-based Loan Recommendation',
    subtitle: 'Supervised Learning for Loan Option Recommendation',
    summary: 'A machine-learning project using historical loan data to explore how applicant and loan attributes can inform suitable loan recommendations.',
    aim: 'Build a data-driven recommendation workflow that can classify or assess loan-related records and suggest potentially suitable options.',
    objectives: [
      'Prepare and examine historical loan data for model development.',
      'Apply supervised-learning algorithms to the recommendation problem.',
      'Compare Logistic Regression and Random Forest approaches.',
      'Present model-driven recommendations based on the available input data.'
    ],
    approach: [
      'Data preparation: organize input features and target labels from the available dataset.',
      'Baseline modelling: train a Logistic Regression model.',
      'Ensemble modelling: train a Random Forest model for comparison.',
      'Review: compare model behaviour and use the selected approach to generate recommendations.'
    ],
    stack: ['Python', 'Logistic Regression', 'Random Forest', 'Supervised Learning'],
    outcome: 'A supervised-learning prototype exploring data-informed loan recommendation. No specific accuracy claim is made here.'
  },
  nids: {
    number: 'CASE FILE / 006',
    category: 'NETWORK SECURITY',
    title: 'Network Intrusion Detection System',
    subtitle: 'Python-Based Network Monitoring and Anomaly Detection',
    summary: 'A network monitoring project combining packet capture and Python-based analysis to support the identification of suspicious network activity.',
    aim: 'Explore automated network traffic monitoring and intrusion-related anomaly detection in a controlled environment.',
    objectives: [
      'Capture network packets for analysis.',
      'Use Scapy and tcpdump in the packet collection and inspection workflow.',
      'Apply a TensorFlow-based detection component.',
      'Support repeatable monitoring and logging on Ubuntu.'
    ],
    approach: [
      'Capture: collect traffic using tcpdump and packet-handling utilities.',
      'Inspect: use Scapy to parse and work with packet-level information.',
      'Detect: apply the TensorFlow component in the anomaly-detection workflow.',
      'Operate: integrate the monitoring process with systemd for service execution and logging.'
    ],
    stack: ['Python', 'TensorFlow', 'Scapy', 'tcpdump', 'Ubuntu', 'systemd'],
    outcome: 'A deployed monitoring workflow integrating packet capture, analysis and automated service execution.'
  },
  publication: {
    number: 'RESEARCH / ICICV-982',
    category: 'CONFERENCE PAPER ACCEPTANCE',
    title: 'Aegis-ASD Research Paper',
    subtitle: 'A Forensic Honeypot Framework for Impersonation Detection using AdaFace',
    summary: 'The paper titled “Aegis-ASD: A Forensic Honeypot Framework for Impersonation Detection using AdaFace” lists Bhupati Hemagirisai as a co-author and is affiliated with SRM Institute of Science and Technology.',
    aim: 'Present the Aegis-ASD research concept and its approach to impersonation detection through an AdaFace-based forensic honeypot framework.',
    objectives: [
      'Describe the proposed forensic honeypot framework for impersonation detection.',
      'Explain the role of AdaFace in the identity-recognition approach.',
      'Contribute the work to the research discussion at ICICV 2026.'
    ],
    approach: [
      'The submitted work underwent the conference review process.',
      'The acceptance letter confirms selection for oral presentation and publication in the conference programme/proceedings.',
      'The listed authors are Saransh Singh, Bhupati Hemagirisai, Akshay Blahatia and Justina Michael J.'
    ],
    stack: ['AdaFace', 'Digital Forensics', 'Biometric Impersonation Detection', 'Research'],
    outcome: 'Acceptance confirmed by the conference letter for oral presentation and publication at the 7th International Conference on Intelligent Communication Technologies and Virtual Mobile Networks (ICICV 2026), scheduled for 20–23 May 2026 at Francis Xavier Engineering College, Tirunelveli, India. The letter is proof of acceptance; it does not by itself verify that the final proceedings publication has already appeared.',
    proof: PUBLIC_ASSET('Acceptance_letter_ICICV-982.pdf'),
    proofLabel: 'OPEN LETTER OF ACCEPTANCE (PDF)'
  }
}

function ProjectDialog({ project, onClose }) {
  React.useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = event => { if (event.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  if (!project) return null

  return <motion.div className="project-dialog-backdrop" role="presentation"
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}>
    <motion.section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title"
      initial={{ opacity: 0, y: 28, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 18, scale: .98 }}
      transition={{ duration: .25 }}>
      <div className="dialog-topline"><span>{project.number} / {project.category}</span><button type="button" onClick={onClose} aria-label="Close project details"><X size={20}/></button></div>
      <p className="dialog-kicker">MULTIVERSE ARCHIVE · PROJECT DOSSIER</p>
      <h2 id="project-dialog-title">{project.title}</h2>
      <h3 className="dialog-subtitle">{project.subtitle}</h3>
      <p className="dialog-summary">{project.summary}</p>
      <div className="dialog-section">
        <h4>01 / MAIN AIM</h4><p>{project.aim}</p>
      </div>
      <div className="dialog-two-col">
        <div className="dialog-section"><h4>02 / OBJECTIVES</h4><ul>{project.objectives.map((item,i)=><li key={i}>{item}</li>)}</ul></div>
        <div className="dialog-section"><h4>03 / APPROACH & METHODOLOGY</h4><ul>{project.approach.map((item,i)=><li key={i}>{item}</li>)}</ul></div>
      </div>
      <div className="dialog-section">
        <h4>04 / TECHNOLOGIES & CLASSIFICATIONS</h4>
        <div className="dialog-tags">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
      </div>
      <div className="dialog-section dialog-outcome">
        <h4>05 / OUTCOME & STATUS</h4><p>{project.outcome}</p>
      </div>
      {project.proof && <a className="dialog-proof" href={project.proof} target="_blank" rel="noreferrer"><span>{project.proofLabel}</span><ArrowUpRight size={18}/></a>}
      <div className="dialog-footer"><span>BH / PROJECT ARCHIVE</span><button type="button" onClick={onClose}>CLOSE DOSSIER <X size={14}/></button></div>
    </motion.section>
  </motion.div>
}

function App() {
  const [entered, setEntered] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [active, setActive] = React.useState('origin')
  const [selectedProject, setSelectedProject] = React.useState(null)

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
              <a className="resume-cta" href={PUBLIC_ASSET("Bhupati-Hemagirisai-Resume.pdf")} target="_blank" rel="noreferrer"><span>VIEW RESUME / PDF</span><ArrowUpRight size={16}/></a>
            </div>
            <div className="home-portrait-wrap">
              <div className="portrait-backdrop"/>
              <div className="hero-photo"><img src={PUBLIC_ASSET("bhupati-profile.webp")} alt="Bhupati Hemagirisai"/></div>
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
            <p className="work-intro">Six case files spanning digital forensics, cyber resilience, network defense, computer vision and applied machine learning. Select any file to inspect its aim, objectives, methodology and technical focus.</p>
          </div>
          <div className="case-grid">
            <article className="case-card case-large project-clickable" role="button" tabIndex="0" onClick={() => setSelectedProject('aegis')} onKeyDown={e => e.key === 'Enter' && setSelectedProject('aegis')} aria-label="Open Aegis-ASD project details">
              <div className="case-meta"><span>CASE FILE / 001</span><span>AI + DIGITAL FORENSICS</span></div>
              <div className="case-art case-art-one"><span>AEGIS<br/>ASD</span><b>01</b></div>
              <div className="case-info"><div><small>FORENSIC HONEYPOT FRAMEWORK</small><h3>Aegis-ASD</h3></div><ArrowUpRight/></div>
              <p>An AI-assisted forensic honeypot framework for impersonation detection using AdaFace. The concept combines biometric identity verification with deception-oriented monitoring to identify suspicious access attempts and preserve investigation-relevant evidence.</p>
              <div className="project-tags"><span>AdaFace</span><span>Biometrics</span><span>Forensic Logging</span><span>Access Control</span></div>
              <div className="project-metrics"><b>RESEARCH <small>accepted for oral presentation</small></b><b>ICICV 2026 <small>conference acceptance</small></b></div>
              <span className="project-open-hint">OPEN CASE FILE ↗</span>
            </article>

            <article className="case-card case-small project-clickable" role="button" tabIndex="0" onClick={() => setSelectedProject('chronos')} onKeyDown={e => e.key === 'Enter' && setSelectedProject('chronos')} aria-label="Open CHRONOS project details">
              <div className="case-meta"><span>CASE FILE / 002</span><span>DIGITAL FORENSICS</span></div>
              <div className="case-art case-art-chronos"><span>CHRONOS<br/>X-ARTIFACT</span><b>02</b></div>
              <div className="case-info"><div><small>CROSS-ARTIFACT FORENSIC INTELLIGENCE</small><h3>CHRONOS</h3></div><ArrowUpRight/></div>
              <p>A unified forensic analysis concept that brings heterogeneous evidence into a common model and correlates artefacts to support incident reconstruction.</p>
              <div className="project-tags"><span>SHA-256</span><span>Evidence Correlation</span><span>Timeline</span><span>Chain of Custody</span></div>
              <span className="project-open-hint">OPEN CASE FILE ↗</span>
            </article>

            <article className="case-card case-small project-clickable" role="button" tabIndex="0" onClick={() => setSelectedProject('resilience')} onKeyDown={e => e.key === 'Enter' && setSelectedProject('resilience')} aria-label="Open Cyber Resilience Toolkit project details">
              <div className="case-meta"><span>CASE FILE / 003</span><span>SECURITY LEARNING</span></div>
              <div className="case-art case-art-resilience"><span>CYBER<br/>RESILIENCE</span><b>03</b></div>
              <div className="case-info"><div><small>CTF + ETHICAL HACKING LEARNING</small><h3>Cyber Resilience Toolkit</h3></div><ArrowUpRight/></div>
              <p>An interactive CTF practice concept paired with a learning repository of practical guides for widely used ethical-hacking tools.</p>
              <div className="project-tags"><span>CTF</span><span>Metasploit</span><span>Burp Suite</span><span>sqlmap</span></div>
              <span className="project-open-hint">OPEN CASE FILE ↗</span>
            </article>

            <article className="case-card case-small project-clickable" role="button" tabIndex="0" onClick={() => setSelectedProject('vehicle')} onKeyDown={e => e.key === 'Enter' && setSelectedProject('vehicle')} aria-label="Open Vehicle Cut-in Detection project details">
              <div className="case-meta"><span>CASE FILE / 004</span><span>COMPUTER VISION</span></div>
              <div className="case-art case-art-two"><span>VEHICLE<br/>CUT-IN</span><b>04</b></div>
              <div className="case-info"><div><small>AI-BASED DETECTION</small><h3>Vehicle Cut-in Detection</h3></div><ArrowUpRight/></div>
              <p>Developed a YOLOv5-based vehicle detection workflow for identifying vehicles merging from adjacent lanes. Converted IDD XML annotations into Pascal VOC format and fine-tuned the object-detection pipeline.</p>
              <div className="project-tags"><span>YOLOv5</span><span>IDD Dataset</span><span>Pascal VOC</span></div>
              <span className="project-open-hint">OPEN CASE FILE ↗</span>
            </article>

            <article className="case-card case-small project-clickable" role="button" tabIndex="0" onClick={() => setSelectedProject('loan')} onKeyDown={e => e.key === 'Enter' && setSelectedProject('loan')} aria-label="Open AI-based Loan Recommendation project details">
              <div className="case-meta"><span>CASE FILE / 005</span><span>MACHINE LEARNING</span></div>
              <div className="case-art case-art-three"><span>LOAN<br/>INTELLIGENCE</span><b>05</b></div>
              <div className="case-info"><div><small>RECOMMENDATION SYSTEM</small><h3>AI-based Loan Recommendation</h3></div><ArrowUpRight/></div>
              <p>A supervised-learning recommendation workflow using Logistic Regression and Random Forest to evaluate historical loan data and suggest suitable loan options.</p>
              <div className="project-tags"><span>Python</span><span>Logistic Regression</span><span>Random Forest</span></div>
              <span className="project-open-hint">OPEN CASE FILE ↗</span>
            </article>

            <article className="case-card case-small project-clickable" role="button" tabIndex="0" onClick={() => setSelectedProject('nids')} onKeyDown={e => e.key === 'Enter' && setSelectedProject('nids')} aria-label="Open Network Intrusion Detection System project details">
              <div className="case-meta"><span>CASE FILE / 006</span><span>NETWORK SECURITY</span></div>
              <div className="case-art case-art-four"><span>NETWORK<br/>DEFENSE</span><b>06</b></div>
              <div className="case-info"><div><small>REAL-TIME ANOMALY DETECTION</small><h3>Network Intrusion Detection System</h3></div><ArrowUpRight/></div>
              <p>A Python-based NIDS using TensorFlow and Scapy, with tcpdump packet capture and systemd service integration on Ubuntu for automated monitoring and logging.</p>
              <div className="project-tags"><span>TensorFlow</span><span>Scapy</span><span>tcpdump</span><span>Ubuntu</span></div>
              <span className="project-open-hint">OPEN CASE FILE ↗</span>
            </article>
          </div>
          <div className="archive-footer"><span>SIX PROJECT FILES / SELECT A CASE TO EXPLORE</span><span>•••</span></div>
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
          <button className="publication-card" type="button" onClick={() => setSelectedProject('publication')}>
            <span className="publication-index">RESEARCH PUBLICATION / ICICV 2026</span>
            <span className="publication-title">Aegis-ASD: A Forensic Honeypot Framework for Impersonation Detection using AdaFace</span>
            <span className="publication-meta">PAPER ID: ICICV-982 · ACCEPTED FOR ORAL PRESENTATION & PUBLICATION</span>
            <span className="publication-action">VIEW PAPER DETAILS & ACCEPTANCE PROOF <ArrowUpRight size={17}/></span>
          </button>
        </section>

        <section className="verse-section journey-section" id="experience">
          <PanelLabel number="05" tone="green">EXPERIENCE & LEADERSHIP</PanelLabel>
          <p className="micro-heading">LEARNING BY DOING. LEADING BY EXAMPLE.</p>
          <h2 className="section-title">FIELD<br/><i>EXPERIENCE.</i></h2>
          <div className="detail-grid experience-grid">
            <article className="detail-card experience-card">
              <span className="detail-kicker">CYBERSECURITY INTERNSHIP</span>
              <h3>Cyber Security Intern</h3>
              <h4>EDUNEXA TECH Pvt. Ltd.</h4>
              <p>Completed an internship in a cybersecurity role, strengthening practical understanding of security principles, threat awareness and structured problem-solving through assigned learning and technical tasks.</p>
            </article>
            <article className="detail-card experience-card">
              <span className="detail-kicker">JUNE 2024 · INTERNSHIP</span>
              <h3>Cybersecurity Intern</h3>
              <h4>Shadow Fox</h4>
              <ul>
                <li>Conducted network vulnerability scans using Nmap.</li>
                <li>Performed directory brute-forcing for web application security testing.</li>
                <li>Analysed intercepted network traffic using Wireshark.</li>
                <li>Demonstrated encryption and decryption with VeraCrypt.</li>
                <li>Practised reverse-shell payload creation with Metasploit in controlled environments.</li>
              </ul>
            </article>
            <article className="detail-card experience-card">
              <span className="detail-kicker">AICTE · CLOUD COMPUTING INTERNSHIP</span>
              <h3>Cloud Computing Intern</h3>
              <h4>AWS · AICTE Internship Programme</h4>
              <p>Completed cloud-computing internship learning focused on AWS fundamentals and cloud concepts, building foundational familiarity with cloud infrastructure and service models.</p>
            </article>
            <article className="detail-card experience-card leadership-card">
              <span className="detail-kicker">JUNE 2025 – PRESENT · STUDENT LEADERSHIP</span>
              <h3>Secretary – Campus Discipline</h3>
              <h4>Directorate of Student Affairs · SRMIST</h4>
              <p>Serve as Secretary, coordinating a student discipline team of approximately 400 members to help maintain campus decorum and support orderly university operations.</p>
              <ul>
                <li>Coordinate team responsibilities, deployment and communication across a large student team.</li>
                <li>Maintain discipline standards and campus decorum during daily operations and major university events.</li>
                <li>Handle time-sensitive situations calmly, prioritise issues and support timely escalation when required.</li>
                <li>Balance multiple responsibilities under pressure while keeping team members aligned and informed.</li>
                <li>Encourage accountability, teamwork and consistent execution through clear direction and follow-through.</li>
              </ul>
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
          <div className="signature-wrap" aria-label="Signature: Hemagirisai Bhupati">
            <span className="signature-caption">SIGNED / BH-001</span>
            <span className="hand-signature">Hemagirisai Bhupati</span>
            <span className="signature-rule"/>
          </div>
          <div className="contact-footer"><span>BHUPATI HEMAGIRISAI</span><span>CYBER SECURITY & DIGITAL FORENSICS</span><span>VIJAYAWADA, INDIA · END TRANSMISSION_</span></div>
        </section>
      </main>
      <footer className="site-footer"><a className="monogram" href="#origin">BH<span>✳</span></a><span>AN ORIGINAL DIGITAL UNIVERSE · © 2026</span><a href="#origin">BACK TO TOP ↑</a></footer>
      <AnimatePresence>{selectedProject && <ProjectDialog project={projectDetails[selectedProject]} onClose={() => setSelectedProject(null)}/>}</AnimatePresence>
    </motion.div>}
  </div>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)