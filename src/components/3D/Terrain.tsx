import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Terrain() {
  const meshRef = useRef<THREE.Points>(null);
  const timer = useMemo(() => new (THREE as any).Timer(), []);
  
  const count = 10000;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = (Math.random() - 0.5) * 100;
      const z = Math.sin(x * 0.1) * Math.cos(y * 0.1) * 2 + 
                Math.sin(x * 0.5) * Math.sin(y * 0.5) * 1.5;
      
      pos[i * 3] = x;
      pos[i * 3 + 1] = z;
      pos[i * 3 + 2] = y;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      timer.update(performance.now() / 1000);
      meshRef.current.rotation.y = timer.getElapsed() * 0.02;
      
      // Glow on hover
      const hoverGlow = (1 - (Math.abs(state.mouse.x) + Math.abs(state.mouse.y)) / 2);
      (meshRef.current.material as THREE.PointsMaterial).opacity = 0.2 + (0.5 * hoverGlow);
      (meshRef.current.material as THREE.PointsMaterial).size = 0.1 + (0.1 * hoverGlow);
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial 
        size={0.15} 
        color="#ff0000" 
        transparent 
        opacity={0.4} 
        sizeAttenuation 
      />
    </points>
  );
}
