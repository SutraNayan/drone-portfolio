import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function ScanningGrid() {
  const meshRef = useRef<THREE.GridHelper>(null);
  const timer = useMemo(() => new (THREE as any).Timer(), []);
  
  useFrame((state) => {
    if (meshRef.current) {
      timer.update(performance.now() / 1000);
      meshRef.current.position.z = (timer.getElapsed() * 2) % 2;
      
      // Mouse interaction
      const mouseFactor = (1 - (Math.abs(state.mouse.x) + Math.abs(state.mouse.y)) / 2);
      (meshRef.current.material as THREE.LineBasicMaterial).opacity = 0.05 + (0.25 * mouseFactor);
      meshRef.current.scale.set(1 + (mouseFactor * 0.1), 1, 1);
    }
  });

  return (
    <gridHelper 
      ref={meshRef} 
      args={[100, 50, "#ff0000", "#111"]} 
      rotation={[Math.PI / 2, 0, 0]} 
      position={[0, 0, 0]}
    >
      <meshBasicMaterial transparent opacity={0.1} />
    </gridHelper>
  );
}
