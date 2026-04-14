import bgImage from '../assets/bg.jpg'
import MainNavbar from './MainNavbar'

function PageFrame({ children }) {
  return (
    <>
      <div
        className="fixed-bg"
        style={{
          backgroundImage: `url(${bgImage})`,
          filter: 'blur(8px)',
        }}
      ></div>
      <div className="fixed-bg-overlay" style={{ opacity: 0.58 }}></div>
      <MainNavbar />
      {children}
      <footer className="footer">
        © 2026 Sarvesh Bhanarkar. All rights reserved.
      </footer>
    </>
  )
}

export default PageFrame