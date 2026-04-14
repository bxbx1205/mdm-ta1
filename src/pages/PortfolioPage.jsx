import { NavLink } from 'react-router-dom'
import PageFrame from '../components/PageFrame'

function PortfolioPage() {
  const routeItems = [
    {
      title: 'About',
      text: 'Background, current focus, and development approach in one place.',
      to: '/about'
    },
    {
      title: 'Skills',
      text: 'Stack breakdown by frontend, backend, data, deployment, and tooling.',
      to: '/skills'
    },
    {
      title: 'Projects',
      text: 'Detailed project cards with problems solved and technical decisions.',
      to: '/projects'
    },
    {
      title: 'Contact',
      text: 'Direct channels, collaboration scope, and response expectations.',
      to: '/contact'
    },
    {
      title: 'Work',
      text: 'Case-style breakdown of key builds with outcomes and highlights.',
      to: '/work'
    }
  ]

  return (
    <PageFrame>
      <section className="hero">
        <div className="hero-content">
          <h1>Sarvesh Bhanarkar</h1>
          <p className="tagline">
            Full-Stack Developer crafting modern web experiences with
            React, Next.js &amp; Express.js
          </p>
          <div className="cta-group">
            <NavLink to="/about" className="cta-btn">About Me</NavLink>
            <NavLink to="/work" className="cta-btn cta-btn-alt">View Work</NavLink>
          </div>
        </div>
      </section>

      <section className="section home-overview">
        <h2 className="section-title">Explore The Site</h2>
        <p className="route-note">Every navbar item opens its own route with dedicated content instead of section jumps.</p>
        <div className="detail-grid">
          {routeItems.map((item) => (
            <article key={item.title} className="detail-card route-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <NavLink to={item.to} className="route-jump-link">Open {item.title}</NavLink>
            </article>
          ))}
        </div>
      </section>
    </PageFrame>
  )
}

export default PortfolioPage
