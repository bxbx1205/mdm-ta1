import PageFrame from '../components/PageFrame'

function WorkPage() {
  const workItems = [
    {
      title: 'ClipVerse',
      description: 'Full-stack clip sharing platform focused on smooth publishing and discovery.',
      role: 'Designed the route flow, frontend experience, and integration patterns for content APIs.',
      outcome: 'Delivered a smoother browse-to-watch-to-publish cycle with better consistency.',
      highlights: [
        'Reusable API-driven feed and profile modules.',
        'Clear route behavior across primary app views.',
        'Streamlined content actions and interaction feedback.'
      ],
      stack: ['React', 'Express', 'MongoDB', 'REST APIs'],
      link: 'https://clipverse-ten.vercel.app/',
      linkText: 'Open Live Project'
    },
    {
      title: 'Profile Locker',
      description: 'Chrome extension to lock and protect browser profile access.',
      role: 'Built core extension logic and secure lock behavior around browser profile access.',
      outcome: 'Added practical profile safety for shared environments with lightweight UX.',
      highlights: [
        'Simple lock/unlock control flow.',
        'Low-friction setup with secure default behavior.',
        'Focused architecture for extension maintainability.'
      ],
      stack: ['JavaScript', 'Chrome APIs', 'Storage APIs'],
      link: 'https://github.com/bxbx1205/profile-locker',
      linkText: 'Open Repository'
    },
    {
      title: 'PFMTools',
      description: 'Personal finance manager with ML support for budgeting insights.',
      role: 'Worked on feature structure and insight modules for budget visibility.',
      outcome: 'Made spending trends easier to interpret through categorized summaries.',
      highlights: [
        'Expense grouping with clearer monthly overview.',
        'Insight-first layout for faster decision making.',
        'Extendable base for advanced analytics.'
      ],
      stack: ['MERN', 'Machine Learning', 'Data Insights'],
      link: 'https://github.com/bxbx1205/PFMTools',
      linkText: 'Open Repository'
    }
  ]

  const process = [
    'Define user journey and route map before implementation.',
    'Build reliable feature slices with API contracts and predictable state flow.',
    'Refine layout, accessibility, and responsiveness across breakpoints.',
    'Validate with lint/build and ship incremental improvements.'
  ]

  return (
    <PageFrame>
      <section className="section route-section">
        <h1 className="section-title">Work</h1>
        <p className="work-intro">Case-style snapshots with role, execution highlights, and practical outcomes.</p>
        <div className="work-grid">
          {workItems.map((item) => (
            <article key={item.title} className="work-card work-case-card">
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="work-split">
                <div>
                  <h3>Role</h3>
                  <p>{item.role}</p>
                </div>
                <div>
                  <h3>Outcome</h3>
                  <p>{item.outcome}</p>
                </div>
              </div>
              <h3>Highlights</h3>
              <ul className="detail-list compact-list">
                {item.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="tag-row project-tags">
                {item.stack.map((tech) => (
                  <span key={tech} className="skill-chip">{tech}</span>
                ))}
              </div>
              <a href={item.link} target="_blank" rel="noreferrer" className="work-link">{item.linkText}</a>
            </article>
          ))}
        </div>

        <article className="detail-card work-process-card">
          <h2>Execution Pattern</h2>
          <ol className="detail-list numbered">
            {process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </article>
      </section>
    </PageFrame>
  )
}

export default WorkPage