import PageFrame from '../components/PageFrame'

function AboutPage() {
  const focusAreas = [
    'Building scalable React frontends with clean component boundaries.',
    'Designing backend APIs with Express and MongoDB for real production use.',
    'Improving performance, responsiveness, and reliability across devices.'
  ]

  const principles = [
    'Start from user flow, then design architecture around clear routes and states.',
    'Prefer simple implementation that is easy to maintain over clever abstractions.',
    'Ship in small iterations with validation through lint and build checks.'
  ]

  const journey = [
    {
      phase: 'Foundation',
      title: 'Core Programming and Web Basics',
      detail: 'Strengthened JavaScript fundamentals and moved from static pages to interactive UI development.'
    },
    {
      phase: 'Full Stack',
      title: 'API and Database Integration',
      detail: 'Started building complete products with React, Express, MongoDB, and secure data handling.'
    },
    {
      phase: 'Current',
      title: 'Product Quality and Delivery',
      detail: 'Focused on shipping polished, route-driven SPAs with better structure, UX depth, and maintainability.'
    }
  ]

  return (
    <PageFrame>
      <section className="section about route-section">
        <h1 className="section-title">About</h1>
        <div className="glass-card about-card">
          <p className="about-text">
            I am a B.Tech student at Ramdeobaba University, Nagpur, specializing in
            Electronics and Computer Science. I build practical products with React,
            Next.js, Express, and MongoDB, and I focus on clean structure, solid UX,
            and reliable end-to-end delivery.
          </p>
        </div>

        <div className="detail-grid">
          <article className="detail-card">
            <h2>Current Focus</h2>
            <ul className="detail-list">
              {focusAreas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="detail-card">
            <h2>How I Build</h2>
            <ul className="detail-list">
              {principles.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

        <h2 className="subsection-title">Journey</h2>
        <div className="timeline-list">
          {journey.map((item) => (
            <article key={item.phase} className="timeline-item">
              <div className="timeline-meta">{item.phase}</div>
              <div className="timeline-content">
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageFrame>
  )
}

export default AboutPage