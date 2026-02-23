import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function MatrixRain() {
  const meshRef = useRef<THREE.Points>(null);
  const timer = useMemo(() => new (THREE as any).Timer(), []);
  
  const count = 3000;
  const { positions, velocities } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
      vel[i] = Math.random() * 0.1 + 0.05;
    }
    return { positions: pos, velocities: vel };
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      timer.update(performance.now() / 1000);
      const pos = meshRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        pos[i * 3 + 1] -= velocities[i];
        if (pos[i * 3 + 1] < -25) pos[i * 3 + 1] = 25;
      }
      meshRef.current.geometry.attributes.position.needsUpdate = true;
      
      // Mouse-reactive glow
      const mouseDist = Math.abs(state.mouse.x) + Math.abs(state.mouse.y);
      (meshRef.current.material as THREE.PointsMaterial).opacity = 0.1 + (0.4 * (1 - mouseDist / 2));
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
        opacity={0.2} 
        sizeAttenuation 
      />
    </points>
  );
}
