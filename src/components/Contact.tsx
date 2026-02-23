import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { NeuralNetwork } from './3D/NeuralNetwork';
import { Suspense } from 'react';

export function Contact() {
  return (
    <section id="contact" style={{ background: 'transparent', position: 'relative', overflow: 'hidden', padding: '10rem 5%' }}>
      {/* Background Interactive Glow */}
      <div className="canvas-container" style={{ position: 'absolute', inset: 0, zIndex: 1, opacity: 0.3 }}>
        <Canvas>
          <Suspense fallback={null}>
            <NeuralNetwork />
          </Suspense>
        </Canvas>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="hud-container hud-brackets"
        style={{ 
          maxWidth: '1200px', margin: '0 auto', 
          display: 'flex', flexDirection: 'row', 
          flexWrap: 'wrap', // Key for mobile stacking
          gap: 'clamp(3rem, 5vw, 5rem)', border: '1px solid var(--kw-red)', 
          padding: 'clamp(2rem, 6vw, 5rem)', 
          background: 'rgba(5,5,5,0.95)',
          position: 'relative', zIndex: 10,
          boxShadow: '0 0 100px rgba(255,50,0,0.1)'
        }}
      >
        {/* Left Info Column */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', minWidth: '0' }}>
          <div className="telemetry-label" style={{ marginBottom: '1.5rem', fontSize: '1rem' }}>COMMS_RELAY_V3: ACTIVE_GHOST</div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', marginBottom: '3.5rem', letterSpacing: '0.1em', lineHeight: 1, color: '#fff' }}>
            INITIATE <span className="gradient-text">UPLINK</span>
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
            <div>
              <div className="telemetry-label">BROKERAGE_ID</div>
              <div className="telemetry-value" style={{ fontSize: '1.4rem', fontWeight: 800 }}>KELLER WILLIAMS ATLANTA</div>
            </div>
            
            <div>
              <div className="telemetry-label">OPERATOR_CREDENTIALS</div>
              <div className="telemetry-value" style={{ color: '#00ff00', fontSize: '1.4rem', fontWeight: 800 }}>[FAA] PART 107 - LICENSED</div>
            </div>
            
            <div>
              <div className="telemetry-label">DEPLOYMENT_GRID</div>
              <div className="telemetry-value" style={{ fontSize: '1.4rem' }}>GEORGIA - FULL METRO COVERAGE</div>
            </div>
          </div>
          
          <div style={{ marginTop: '5rem', borderTop: '1px solid rgba(255,0,0,0.3)', paddingTop: '4rem', display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
             <div style={{ width: '80px', height: '80px', border: '2px solid var(--kw-red)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--kw-red)', fontSize: '1.8rem', fontWeight: 900 }}>KW</div>
             <div style={{ color: '#777', fontSize: '0.9rem', fontFamily: 'var(--font-mono)', lineHeight: 1.7 }}>
               SECURE TRANSMISSION NODE: 09<br />
               END-TO-END ENCRYPTION ACTIVE
             </div>
          </div>
        </div>
        
        {/* Right Form Column - Surgical Alignment for Mobile */}
        <div style={{ flex: '1 1 100%', maxWidth: '600px', minWidth: '0' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', width: '100%' }} onSubmit={(e) => e.preventDefault()}>
            <div style={{ position: 'relative', width: '100%' }}>
               <div className="telemetry-label" style={{ position: 'absolute', top: '-10px', left: '15px', background: '#050505', padding: '0 10px', fontSize: '0.7rem', zIndex: 1 }}>OPERATOR_NAME</div>
               <input 
                 type="text" 
                 placeholder="ENTER_NAME_HERE" 
                 style={{ width: '100%', background: 'transparent', border: '1px solid rgba(255,0,0,0.5)', padding: '2rem', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', outline: 'none', boxSizing: 'border-box' }} 
               />
            </div>
            
            <div style={{ position: 'relative', width: '100%' }}>
               <div className="telemetry-label" style={{ position: 'absolute', top: '-10px', left: '15px', background: '#050505', padding: '0 10px', fontSize: '0.7rem', zIndex: 1 }}>SOURCE_CHANNEL</div>
               <input 
                 type="email" 
                 placeholder="EMAIL_ADDRESS" 
                 style={{ width: '100%', background: 'transparent', border: '1px solid rgba(255,0,0,0.5)', padding: '2rem', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', outline: 'none', boxSizing: 'border-box' }} 
               />
            </div>

            <div style={{ position: 'relative', width: '100%' }}>
               <div className="telemetry-label" style={{ position: 'absolute', top: '-10px', left: '15px', background: '#050505', padding: '0 10px', fontSize: '0.7rem', zIndex: 1 }}>MISSION_OBJECTIVES</div>
               <textarea 
                 placeholder="PROJECT_PARAMETERS_HERE..." 
                 rows={5} 
                 style={{ width: '100%', background: 'transparent', border: '1px solid rgba(255,0,0,0.5)', padding: '2rem', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '1.1rem', resize: 'none', outline: 'none', boxSizing: 'border-box' }} 
               />
            </div>
            
            <button type="submit" style={{ padding: '2.5rem', fontSize: '1.4rem', width: '100%', cursor: 'pointer', display: 'block' }}>TRANSMIT DATA</button>
          </form>
        </div>
      </motion.div>
      
      {/* Mobile-only safety padding to prevent bottom clipping */}
      <div style={{ height: '5rem', width: '100%' }} />

      <style>{`
        @media (max-width: 900px) {
          #contact .hud-container {
            flex-direction: column !important;
            padding: 3rem 1.5rem !important;
          }
          #contact .hud-container > div {
            width: 100% !important;
            flex: none !important;
            max-width: 100% !important;
          }
          #contact form {
            gap: 2rem !important;
          }
          #contact button {
            padding: 1.5rem !important;
            font-size: 1.1rem !important;
          }
        }
      `}</style>
    </section>
  );
}
