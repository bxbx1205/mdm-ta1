import PageFrame from '../components/PageFrame'

function ProjectsPage() {
  const projects = [
    {
      title: 'ClipVerse',
      sub: 'Full-Stack Clip Sharing Platform',
      desc: 'A full-stack clip sharing platform built with modern web technologies enabling users to share and discover clips seamlessly.',
      problem: 'Creators needed a simple way to publish and manage short clips with smooth playback and discovery.',
      approach: 'Built a React-based experience with API-first backend architecture, media handling, and account-linked actions.',
      impact: [
        'Reduced friction for publish and browse flows with route-level clarity.',
        'Enabled reusable backend endpoints for feed, profile, and content actions.'
      ],
      stack: ['React', 'Express', 'MongoDB', 'REST'],
      live: 'https://clipverse-ten.vercel.app/',
      github: 'https://github.com/bxbx1205/ClipVerse'
    },
    {
      title: 'Profile Locker',
      sub: 'Chrome Extension for Browser Security',
      desc: 'A Chrome extension enhancing browser security by locking and protecting user profiles with secure authentication.',
      problem: 'Shared systems needed safer browser profile access with lower accidental exposure risk.',
      approach: 'Implemented extension-side controls, secure lock flow, and clear unlock interaction for practical usage.',
      impact: [
        'Added an extra security layer without complex setup.',
        'Made lock/unlock operations straightforward for non-technical users.'
      ],
      stack: ['JavaScript', 'Chrome APIs', 'Storage APIs'],
      live: null,
      github: 'https://github.com/bxbx1205/profile-locker'
    },
    {
      title: 'PFMTools',
      sub: 'Personal Finance Manager with ML',
      desc: 'A personal finance management tool integrated with ML capabilities for smart budgeting and financial insights.',
      problem: 'Budget tracking apps often fail to explain spending trends in actionable terms.',
      approach: 'Combined transaction tracking with ML-assisted categorization and clearer monthly insight summaries.',
      impact: [
        'Improved visibility into spending behavior through categorized reporting.',
        'Helped users make budgeting decisions faster with summarized insights.'
      ],
      stack: ['MERN', 'Machine Learning', 'Data Visualization'],
      live: null,
      github: 'https://github.com/bxbx1205/PFMTools'
    }
  ]

  return (
    <PageFrame>
      <section className="section projects route-section">
        <h1 className="section-title">Projects</h1>
        <p className="route-note">Each project includes context, implementation approach, and measurable practical value.</p>
        <div className="projects-grid detailed-projects-grid">
          {projects.map((project) => (
            <article key={project.title} className="project-card detailed-project-card">
              <h3>{project.title}</h3>
              <div className="project-sub">{project.sub}</div>
              <p className="project-summary">{project.desc}</p>
              <div className="project-block">
                <h4>Problem</h4>
                <p>{project.problem}</p>
              </div>
              <div className="project-block">
                <h4>Approach</h4>
                <p>{project.approach}</p>
              </div>
              <div className="project-block">
                <h4>Impact</h4>
                <ul className="detail-list compact-list">
                  {project.impact.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="tag-row project-tags">
                {project.stack.map((item) => (
                  <span key={item} className="skill-chip">{item}</span>
                ))}
              </div>
              <div className="project-links">
                {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live ↗</a>}
                <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageFrame>
  )
}

export default ProjectsPage