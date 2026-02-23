import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { ScanningGrid } from './3D/ScanningGrid';
import { Suspense } from 'react';

const portfolioItems = [
  { id: '1', type: 'video', title: 'Luxury Estate Tour', coords: '33.7490° N, 84.3880° W', url: 'https://placehold.co/1280x720/030303/ff0000?text=4K+DRONE+FEED' },
  { id: '2', type: 'image', title: 'Commercial Sky-View', coords: '33.7537° N, 84.3895° W', url: 'https://placehold.co/800x600/030303/ff0000?text=SKY-VIEW+SCAN' },
  { id: '3', type: 'image', title: 'Property Mapping', coords: '33.7485° N, 84.3915° W', url: 'https://placehold.co/800x600/030303/ff0000?text=TERRAIN+MAP' },
  { id: '4', type: 'video', title: 'Cinematic Sunset', coords: '33.7490° N, 84.3880° W', url: 'https://placehold.co/1280x720/030303/ff0000?text=SUNSET+REEL' },
];

export function Portfolio() {
  return (
    <section id="portfolio" style={{ background: '#020202', position: 'relative', padding: '10rem 5%' }}>
      <div className="canvas-container" style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.2 }}>
        <Canvas>
          <Suspense fallback={null}>
            <ScanningGrid />
          </Suspense>
        </Canvas>
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        style={{ position: 'relative', zIndex: 10 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '8rem' }}>
          <div className="telemetry-label" style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>SENSING SYSTEM: ACTIVE</div>
          <h2 style={{ fontSize: 'clamp(3rem, 12vw, 8.5rem)', letterSpacing: '0.2em', lineHeight: 1 }}>
            DATA <span className="gradient-text">FILES</span>
          </h2>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 500px), 1fr))', 
          gap: '4rem',
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          {portfolioItems.map((item) => (
            <motion.div 
              key={item.id}
              className="hud-container hud-brackets"
              whileHover={{ scale: 1.03, zIndex: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              style={{ overflow: 'hidden', padding: '1.5rem', border: '1px solid rgba(255,0,0,0.15)', background: 'rgba(5,5,5,0.9)' }}
            >
              <div style={{ position: 'relative', paddingTop: item.type === 'video' ? '56.25%' : '75%', width: '100%', background: '#000' }}>
                <div style={{ position: 'absolute', top: '15px', left: '15px', zIndex: 5, padding: '8px 15px', background: 'rgba(255,0,0,0.85)', color: '#fff', fontSize: '0.8rem', fontWeight: 900, fontFamily: 'var(--font-mono)' }}>
                  REC [00:{item.id}:42:15]
                </div>
                <img 
                  src={item.url} 
                  alt={item.title} 
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
                />
                
                <div style={{ 
                  position: 'absolute', inset: '10%', 
                  border: '1px solid rgba(255,0,0,0.25)', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  pointerEvents: 'none'
                }}>
                  <div style={{ width: '50px', height: '1px', background: 'rgba(255,0,0,0.5)' }} />
                  <div style={{ width: '1px', height: '50px', background: 'rgba(255,0,0,0.5)' }} />
                </div>
              </div>
              
              <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem' }}>
                <div style={{ flexGrow: 1 }}>
                  <div className="telemetry-label" style={{ fontSize: '0.7rem', opacity: 0.6 }}>LOG_ID: {item.id}09-ATL_DEEP_SCAN</div>
                  <h3 style={{ fontSize: '2.2rem', margin: '0.8rem 0', color: '#fff', letterSpacing: '0.05em' }}>{item.title}</h3>
                  <div className="telemetry-value" style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.6)' }}>{item.coords}</div>
                </div>
                <button style={{ padding: '1rem 2rem', fontSize: '0.8rem', flexShrink: 0 }}>UPLINK</button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
