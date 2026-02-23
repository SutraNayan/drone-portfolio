import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'HOME', href: '#hero', id: '01' },
    { label: 'SPECS', href: '#about', id: '02' },
    { label: 'LOGS', href: '#portfolio', id: '03' },
    { label: 'UPLINK', href: '#contact', id: '04' }
  ];

  return (
    <nav style={{ 
      position: 'fixed', top: 0, left: 0, right: 0, 
      padding: isScrolled ? '1rem 5%' : '2.5rem 5%', 
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
      zIndex: 1000,
      transition: 'all 0.5s cubic-bezier(0.19, 1, 0.22, 1)',
      background: (isScrolled || isMenuOpen) ? 'rgba(0,0,0,0.95)' : 'transparent',
      backdropFilter: (isScrolled || isMenuOpen) ? 'blur(20px)' : 'none',
      borderBottom: isScrolled ? '1px solid var(--hud-border)' : 'none'
    }}>
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="hud-container hud-brackets" 
        style={{ padding: '0.8rem 1.5rem', zIndex: 1001 }}
      >
        <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
          DRONE<span className="gradient-text">AGENT</span>.ATL
        </div>
      </motion.div>
      
      {/* Desktop Menu */}
      <div className="desktop-menu" style={{ display: 'flex', gap: '3rem' }}>
        {navItems.map((item, i) => (
          <motion.a 
            key={item.label}
            href={item.href}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.1, color: 'var(--kw-red)' }}
            style={{ 
              color: i === 0 ? 'var(--kw-red)' : '#fff', 
              fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.2em',
              textDecoration: 'none', fontFamily: 'var(--font-mono)'
            }}
          >
            [ {item.id} ] {item.label}
          </motion.a>
        ))}
      </div>

      {/* Mobile Menu Toggle */}
      <div 
        className="mobile-toggle" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        style={{ 
          cursor: 'pointer', zIndex: 1001, display: 'none',
          padding: '10px', border: '1px solid var(--kw-red)', 
          color: '#fff', fontSize: '0.7rem', fontWeight: 800, fontFamily: 'var(--font-mono)'
        }}
      >
        {isMenuOpen ? '[ CLOSE ]' : '[ MENU ]'}
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            style={{ 
              position: 'fixed', top: 0, left: 0, right: 0, 
              background: '#000', display: 'flex', flexDirection: 'column', 
              justifyContent: 'center', alignItems: 'center', gap: '3rem'
            }}
          >
            {navItems.map((item, i) => (
              <motion.a 
                key={item.label}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                style={{ 
                  color: '#fff', fontSize: '1.5rem', fontWeight: 800, 
                  letterSpacing: '0.4em', textDecoration: 'none'
                }}
              >
                [ {item.id} ] {item.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-menu { display: none !important; }
          .mobile-toggle { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
