import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { MatrixRain } from './3D/MatrixRain';
import { Suspense } from 'react';

export function About() {
  return (
    <section id="about" style={{ padding: '8rem 5%', display: 'flex', justifyContent: 'center', position: 'relative' }}>
      <div className="canvas-container" style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.3 }}>
        <Canvas>
          <Suspense fallback={null}>
            <MatrixRain />
          </Suspense>
        </Canvas>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        style={{ 
          maxWidth: '1200px', width: '100%',
          borderLeft: '5px solid var(--kw-red)', paddingLeft: 'clamp(1.5rem, 5vw, 4rem)',
          position: 'relative', zIndex: 10
        }}
      >
        <div className="telemetry-label" style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>SYSTEM SPECIFICATIONS: VERIFIED</div>
        <h2 style={{ fontSize: 'clamp(2.5rem, 8vw, 6.5rem)', marginBottom: '5rem', letterSpacing: '0.2em', lineHeight: 0.9 }}>
          SYSTEM<br /><span className="gradient-text">CAPABILITIES</span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          {[
            { 
              id: '01', title: 'FAA OPERATOR', 
              desc: 'Part 107 Commercial Licensed. Over 500 successful flight deployments in complex urban and high-value residential environments.' 
            },
            { 
              id: '02', title: 'KW INTEGRATION', 
              desc: 'Licensed Realtor at Keller Williams Atlanta. Strategic aerial visualization tailored specifically for luxury market conversion.' 
            },
            { 
              id: '03', title: 'SENSOR ARRAY', 
              desc: '4K HDR 60FPS Video Capture. 48MP RAW Stills. Precision thermal imaging and LiDAR mapping for commercial development.' 
            }
          ].map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="hud-container hud-brackets" 
              style={{ padding: '3.5rem', background: 'rgba(255,0,0,0.04)', position: 'relative' }}
            >
              <div className="telemetry-label" style={{ marginBottom: '1.5rem', opacity: 0.5 }}>MODULE_{item.id}</div>
              <h3 style={{ color: '#fff', marginBottom: '2rem', fontSize: '2.2rem', letterSpacing: '0.15em' }}>{item.title}</h3>
              <p style={{ color: '#aaa', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', lineHeight: '1.9' }}>
                 {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
