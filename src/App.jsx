import { useState, useEffect } from 'react'
import bgImage from './assets/bg.jpg'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollBlur, setScrollBlur] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const vh = window.innerHeight
      const startBlur = 2
      const maxBlur = 22
      const blur = startBlur + Math.min(scrollY / (vh * 0.8), 1) * (maxBlur - startBlur)
      setScrollBlur(blur)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const skills = [
    'React.js', 'Next.js', 'Express.js', 'MongoDB',
    'Tailwind CSS', 'Bootstrap', 'REST APIs',
    'Mongoose', 'React Router', 'Axios', 'JavaScript', 'Git'
  ]

  const projects = [
    {
      title: 'ClipVerse',
      sub: 'Full-Stack Clip Sharing Platform',
      desc: 'A full-stack clip sharing platform built with modern web technologies enabling users to share and discover clips seamlessly.',
      live: 'https://clipverse-ten.vercel.app/',
      github: 'https://github.com/bxbx1205/ClipVerse'
    },
    {
      title: 'Profile Locker',
      sub: 'Chrome Extension for Browser Security',
      desc: 'A Chrome extension enhancing browser security by locking and protecting user profiles with secure authentication.',
      live: null,
      github: 'https://github.com/bxbx1205/profile-locker'
    },
    {
      title: 'PFMTools',
      sub: 'Personal Finance Manager with ML',
      desc: 'A personal finance management tool integrated with ML capabilities for smart budgeting and financial insights.',
      live: null,
      github: 'https://github.com/bxbx1205/PFMTools'
    }
  ]

  const handleNavClick = () => setMenuOpen(false)

  return (
    <>
      <div
        className="fixed-bg"
        style={{
          backgroundImage: `url(${bgImage})`,
          filter: `blur(${scrollBlur}px)`,
        }}
      ></div>
      <div className="fixed-bg-overlay" style={{ opacity: Math.min(scrollBlur / 12, 0.65) }}></div>

      <nav className="navbar">
        <div className="nav-logo">Sarvesh.Bxbx</div>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" onClick={handleNavClick}>Home</a>
          <a href="#about" onClick={handleNavClick}>About</a>
          <a href="#skills" onClick={handleNavClick}>Skills</a>
          <a href="#projects" onClick={handleNavClick}>Projects</a>
          <a href="#contact" onClick={handleNavClick}>Contact</a>
        </div>
        {menuOpen && <div className="menu-overlay" onClick={() => setMenuOpen(false)}></div>}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Sarvesh Bhanarkar</h1>
          <p className="tagline">
            Full-Stack Developer crafting modern web experiences with
            React, Next.js &amp; Express.js
          </p>
          <a href="#contact" className="cta-btn">Get in Touch</a>
        </div>
      </section>

      <section id="about" className="section about">
        <h2 className="section-title">About Me</h2>
        <div className="glass-card about-card">
          <p className="about-text">
            I'm a B.Tech student at Ramdeobaba University, Nagpur, specializing in
            Electronics &amp; Computer Science (CGPA: 8.28). I've built and maintained 10+
            technical projects involving full-stack development, REST APIs, and secure
            data handling. Passionate about solving real-world problems through clean,
            efficient code and modern web technologies.
          </p>
        </div>
      </section>

      <section id="skills" className="section skills">
        <h2 className="section-title">Skills</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-chip">{skill}</span>
          ))}
        </div>
      </section>

      <section id="projects" className="section projects">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((p) => (
            <div key={p.title} className="project-card">
              <h3>{p.title}</h3>
              <div className="project-sub">{p.sub}</div>
              <p>{p.desc}</p>
              <div className="project-links">
                {p.live && <a href={p.live} target="_blank" rel="noreferrer">Live ↗</a>}
                <a href={p.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact">
        <h2 className="section-title">Contact</h2>
        <div className="glass-card contact-card">
          <div className="contact-info">
            <p>srbhanarkar05@gmail.com</p>
            <p>+91 9867581205</p>
          </div>
          <div className="social-links">
          <a href="https://github.com/bxbx1205" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/sarvesh-bhanarkar/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:srbhanarkar05@gmail.com">Email</a>
          </div>
        </div>
      </section>

      <footer className="footer">
        © 2026 Sarvesh Bhanarkar. All rights reserved.
      </footer>
    </>
  )
}

export default App
