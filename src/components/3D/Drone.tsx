import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function Drone() {
  const group = useRef<THREE.Group>(null);
  const timer = useMemo(() => new (THREE as any).Timer(), []);
  
  useFrame(() => {
    timer.update(performance.now() / 1000);
    const elapsed = timer.getElapsed();
    if (group.current) {
      group.current.position.y = Math.sin(elapsed) * 0.5;
      group.current.rotation.y += 0.01;
      group.current.rotation.z = Math.sin(elapsed * 0.5) * 0.1;
    }
  });

  return (
    <group ref={group}>
      <mesh>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#ff0000" wireframe emissive="#ff0000" emissiveIntensity={3} />
      </mesh>
      
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.5, 0.015, 16, 100]} />
        <meshStandardMaterial color="#ff0000" transparent opacity={0.6} />
      </mesh>
      
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[2.8, 0.01, 16, 100]} />
        <meshStandardMaterial color="#ff0000" transparent opacity={0.4} />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={6} />
      </mesh>
      
      <pointLight color="#ff0000" intensity={20} distance={15} />
    </group>
  );
}
