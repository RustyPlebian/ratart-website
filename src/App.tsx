import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ArtistGrid from './components/ArtistGrid'
import ArtistPage from './components/ArtistPage'

function Home() {
  return (
    <main>
      <Hero />
      <ArtistGrid />

      {/* Upcoming Shows Section */}
      <section id="shows" className="section-padding">
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem', textAlign: 'center' }}>UPCOMING <span className="accent-text">SHOWS</span></h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Show Item 1 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '2rem', padding: '2rem', background: 'var(--secondary-bg)', border: '1px solid rgba(255,255,255,0.1)', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-color)', lineHeight: 1 }}>OCT 24</p>
                <p style={{ color: 'var(--muted-text)', fontWeight: 700 }}>2026</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>FLESH MACHINE</h3>
                <p style={{ color: 'var(--muted-text)' }}>Gaukurinn &bull; Reykjavík, IS</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <a href="#" style={{ padding: '0.75rem 1.5rem', background: 'transparent', color: 'var(--text-color)', border: '1px solid var(--accent-color)', fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>TICKETS</a>
              </div>
            </div>

            {/* Show Item 2 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '2rem', padding: '2rem', background: 'var(--secondary-bg)', border: '1px solid rgba(255,255,255,0.1)', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-color)', lineHeight: 1 }}>NOV 12</p>
                <p style={{ color: 'var(--muted-text)', fontWeight: 700 }}>2026</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>HULDA</h3>
                <p style={{ color: 'var(--muted-text)' }}>Iðnó &bull; Reykjavík, IS</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <a href="#" style={{ padding: '0.75rem 1.5rem', background: 'transparent', color: 'var(--text-color)', border: '1px solid var(--accent-color)', fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>TICKETS</a>
              </div>
            </div>

            {/* Show Item 3 */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '2rem', padding: '2rem', background: 'var(--secondary-bg)', border: '1px solid rgba(255,255,255,0.1)', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent-color)', lineHeight: 1 }}>DEC 05</p>
                <p style={{ color: 'var(--muted-text)', fontWeight: 700 }}>2026</p>
              </div>
              <div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>RATART SHOWCASE</h3>
                <p style={{ color: 'var(--muted-text)' }}>Harpa &bull; Reykjavík, IS</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <a href="#" style={{ padding: '0.75rem 1.5rem', background: 'var(--accent-color)', color: '#fff', border: '1px solid var(--accent-color)', fontWeight: 700, textDecoration: 'none', display: 'inline-block' }}>TICKETS</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>ABOUT <span className="accent-text">RATART</span></h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--muted-text)' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
      </section>

      {/* Merch Teaser Section */}
      <section id="merch" className="section-padding" style={{ background: 'var(--secondary-bg)' }}>
        <div className="container">
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>MERCH <span className="accent-text">COMING SOON</span></h2>
          <div style={{ padding: '4rem', border: '5px solid var(--bg-color)', textAlign: 'center' }}>
            <p style={{ fontSize: '2rem', fontWeight: 900, opacity: 0.1 }}>SHOP UNDER CONSTRUCTION</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding">
        <div className="container" style={{ maxWidth: '600px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>GET IN <span className="accent-text">TOUCH</span></h2>
          <form action="https://formsubmit.co/contact@ratart.co" method="POST" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
            <input type="hidden" name="_subject" value="New Contact Form Submission - RatArt" />
            <input type="hidden" name="_captcha" value="false" />

            <div>
              <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 700 }}>NAME</label>
              <input type="text" id="name" name="name" required style={{ width: '100%', padding: '1rem', background: 'var(--secondary-bg)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-color)' }} />
            </div>
            <div>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 700 }}>EMAIL</label>
              <input type="email" id="email" name="email" required style={{ width: '100%', padding: '1rem', background: 'var(--secondary-bg)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-color)' }} />
            </div>
            <div>
              <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 700 }}>MESSAGE</label>
              <textarea id="message" name="message" rows={5} required style={{ width: '100%', padding: '1rem', background: 'var(--secondary-bg)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-color)', resize: 'vertical' }}></textarea>
            </div>
            <button type="submit" style={{ padding: '1rem 2rem', background: 'var(--accent-color)', color: '#fff', border: 'none', fontWeight: 900, cursor: 'pointer', marginTop: '1rem' }}>
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/artist/:id" element={<ArtistPage />} />
      </Routes>
      <footer className="section-padding" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', textAlign: 'center' }}>
        <div className="container">
          <p style={{ fontWeight: 900, fontSize: '1.5rem', marginBottom: '1rem' }}>RAT<span className="accent-text">ART</span></p>
          <p style={{ color: 'var(--muted-text)' }}>&copy; 2026 RATART MANAGEMENT. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>
    </>
  )
}

export default App
