import './App.css'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Portfolio } from './components/Portfolio'
import { Contact } from './components/Contact'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
      
      <footer style={{ padding: '3rem 10%', textAlign: 'center', background: '#000', borderTop: '1px solid var(--glass-border)' }}>
        <p style={{ color: '#444', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.1em' }}>
          © 2026 DRONEAGENT.ATL | REAL ESTATE & AERIAL SOLUTIONS<br />
          Licensed Realtor at Keller Williams Realty. All Rights Reserved.
        </p>
      </footer>
    </div>
  )
}

export default App
