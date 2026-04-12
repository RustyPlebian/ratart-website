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



      {/* About Section */}
      <section id="about" className="section-padding">
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>ABOUT <span className="accent-text">RATART</span></h2>
          <p style={{ fontSize: '1.25rem', color: 'var(--muted-text)' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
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
