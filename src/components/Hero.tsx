import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera, Environment, Stars, Float } from '@react-three/drei';
import { Suspense, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terrain } from './3D/Terrain';
import { Drone } from './3D/Drone';

export function Hero() {
  const [coords, setCoords] = useState({ x: 33.7490, y: 84.3880 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCoords({
        x: 33.7490 + (Math.random() - 0.5) * 0.0005,
        y: -84.3880 + (Math.random() - 0.5) * 0.0005
      });
    }, 150);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" style={{ minHeight: '100vh', padding: 0, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="scanner" />
      
      {/* 3D Visualizer Layer - Increased opacity for visibility */}
      <div className="canvas-container" style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.6 }}>
        <Canvas shadows>
          <PerspectiveCamera makeDefault position={[0, 15, 40]} fov={45} />
          {/* Subtle scene lighting to bounce off gradient */}
          <Suspense fallback={null}>
            <Stars radius={100} depth={50} count={2500} factor={6} saturation={0} fade speed={1.5} />
            <Terrain />
            <Float speed={4} rotationIntensity={1.5} floatIntensity={1}>
              <Drone />
            </Float>
            <Environment preset="night" />
            <ambientLight intensity={0.2} />
            <spotLight position={[20, 30, 10]} angle={0.25} penumbra={1} intensity={5} color="#ff0000" />
            <pointLight position={[-10, 10, -10]} intensity={2} color="#fff" />
          </Suspense>
        </Canvas>
      </div>

      <div style={{ 
        position: 'relative', zIndex: 10, width: '100%', maxWidth: '1400px', 
        padding: '12rem 5% 5rem', 
        display: 'flex', flexDirection: 'column', gap: '3rem'
      }}>
        <div className="desktop-telemetry" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="hud-container hud-brackets" style={{ padding: '1.5rem 2.5rem', borderLeft: '5px solid var(--kw-red)' }}
          >
            <div className="telemetry-label">SAT_LINK_09: ESTABLISHED</div>
            <div className="telemetry-value" style={{ color: '#00ff00', fontSize: '1.2rem', textShadow: '0 0 10px rgba(0,255,0,0.5)' }}>CONNECTED [98.4%]</div>
            <div className="telemetry-label" style={{ marginTop: '1rem' }}>GEO_COORD [ATL]</div>
            <div className="telemetry-value">{coords.x.toFixed(5)}°N / {coords.y.toFixed(5)}°W</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="hud-container hud-brackets" style={{ padding: '1.5rem 2.5rem', textAlign: 'right' }}
          >
            <div className="telemetry-label">ALTITUDE_REL</div>
            <div className="telemetry-value" style={{ fontSize: '1.3rem' }}>385.2 FT</div>
            <div className="telemetry-label" style={{ marginTop: '1rem' }}>VECTOR_STATUS</div>
            <div className="telemetry-value">STABLE [HOVER]</div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{ 
            border: '1px solid rgba(255,0,0,0.2)', padding: '5rem 2rem', 
            background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(12px)',
            textAlign: 'center', alignSelf: 'center', width: '100%', maxWidth: '1000px',
            boxShadow: '0 0 60px rgba(255,0,0,0.05)'
          }}
        >
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 0.8 }}
            style={{ color: 'var(--kw-red)', fontSize: '0.8rem', letterSpacing: '0.8em', marginBottom: '2.5rem', fontFamily: 'var(--font-mono)', fontWeight: 800 }}
          >
            &lt; FLIGHT_SPEC: ACTIVE_FEED &gt;
          </motion.div>
          <h1 style={{ fontSize: 'clamp(3.5rem, 12vw, 8.5rem)', lineHeight: 0.85, color: '#fff', letterSpacing: '0.05em' }}>
            CINEMATIC<br />
            <span className="gradient-text">SKY CORE</span>
          </h1>
          
          <div style={{ marginTop: '6rem' }}>
            <button onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}>
              INITIALIZE SCAN
            </button>
          </div>
        </motion.div>

        <div style={{ 
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '3rem',
          textAlign: 'center'
        }}>
          <div className="telemetry-label" style={{ fontSize: '0.9rem' }}>OPERATOR: FAA PART 107 LICENSED</div>
          <div className="telemetry-label" style={{ fontSize: '0.9rem' }}>AFFILIATION: KELLER WILLIAMS REALTY</div>
          <div className="telemetry-label" style={{ color: '#00ff00', fontSize: '0.9rem' }}>SYSTEM_CORE_V4.9.0: OK</div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-telemetry { display: none !important; }
          #hero { padding-top: 6rem !important; }
        }
      `}</style>
    </section>
  );
}
