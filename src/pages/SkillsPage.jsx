import PageFrame from '../components/PageFrame'

function SkillsPage() {
  const skillGroups = [
    {
      title: 'Frontend Engineering',
      summary: 'Building responsive, route-driven interfaces and reusable component systems.',
      items: ['React.js', 'Next.js', 'React Router', 'JavaScript', 'Tailwind CSS', 'Bootstrap']
    },
    {
      title: 'Backend and Data',
      summary: 'Designing reliable API layers and data modeling for production-ready features.',
      items: ['Express.js', 'MongoDB', 'Mongoose', 'REST APIs']
    },
    {
      title: 'Workflow and Tooling',
      summary: 'Fast iteration with clear version control and practical API/testing workflows.',
      items: ['Git', 'Axios', 'Postman', 'Vite', 'npm']
    }
  ]

  const workflow = [
    'Map user journey and route structure before coding UI.',
    'Build feature slices with simple state and clear component boundaries.',
    'Connect APIs, validate errors, then optimize layout and responsiveness.',
    'Run lint/build checks before final handoff.'
  ]

  const strengths = [
    'API integration and state flow',
    'Responsive design and UX consistency',
    'Modular component composition',
    'Code readability and maintainability'
  ]

  return (
    <PageFrame>
      <section className="section skills route-section">
        <h1 className="section-title">Skills</h1>
        <p className="route-note">Detailed by capability so each area reflects actual delivery work, not just a flat list of tools.</p>

        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article key={group.title} className="detail-card skill-group">
              <h2>{group.title}</h2>
              <p>{group.summary}</p>
              <div className="tag-row">
                {group.items.map((item) => (
                  <span key={item} className="skill-chip">{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="detail-grid">
          <article className="detail-card">
            <h2>Delivery Workflow</h2>
            <ol className="detail-list numbered">
              {workflow.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </article>
          <article className="detail-card">
            <h2>Core Strengths</h2>
            <ul className="detail-list">
              {strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </PageFrame>
  )
}

export default SkillsPage