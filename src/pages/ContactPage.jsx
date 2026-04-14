import PageFrame from '../components/PageFrame'

function ContactPage() {
  const channels = [
    {
      label: 'Email',
      value: 'srbhanarkar05@gmail.com',
      note: 'Best for project scope, timelines, and formal collaboration.',
      href: 'mailto:srbhanarkar05@gmail.com'
    },
    {
      label: 'Phone',
      value: '+91 9867581205',
      note: 'Useful for quick updates and requirement clarification.',
      href: 'tel:+919867581205'
    },
    {
      label: 'LinkedIn',
      value: 'Sarvesh Bhanarkar',
      note: 'For networking, role discussions, and opportunity conversations.',
      href: 'https://www.linkedin.com/in/sarvesh-bhanarkar/'
    }
  ]

  const collaboration = [
    'Frontend route and UI architecture for SPAs.',
    'API-connected features using React, Express, and MongoDB.',
    'Refactoring existing projects for cleaner navigation and structure.',
    'Short project sprints for student or startup products.'
  ]

  const response = [
    'Typical response window: within 24 hours on weekdays.',
    'Preferred first message: project goal, scope, and deadline context.',
    'Can align on part-time or milestone-based delivery plans.'
  ]

  return (
    <PageFrame>
      <section className="section contact route-section">
        <h1 className="section-title">Contact</h1>
        <p className="route-note">Open to internships, project collaborations, and product-focused full-stack work.</p>

        <div className="contact-grid">
          {channels.map((item) => (
            <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined} className="contact-method-card">
              <span className="contact-method-label">{item.label}</span>
              <strong className="contact-method-value">{item.value}</strong>
              <span className="contact-method-note">{item.note}</span>
            </a>
          ))}
        </div>

        <div className="detail-grid contact-detail-grid">
          <article className="detail-card">
            <h2>Collaboration Scope</h2>
            <ul className="detail-list">
              {collaboration.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="detail-card">
            <h2>Availability</h2>
            <ul className="detail-list">
              {response.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>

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
    </PageFrame>
  )
}

export default ContactPage