import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function NeuralNetwork() {
  const meshRef = useRef<THREE.Group>(null);
  const timer = useMemo(() => new (THREE as any).Timer(), []);
  
  const count = 50;
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push(new THREE.Vector3(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40
      ));
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (meshRef.current) {
      timer.update(performance.now() / 1000);
      meshRef.current.rotation.y = timer.getElapsed() * 0.1;
      
      // Reactive glow
      const mouseFactor = (1 - (Math.abs(state.mouse.x) + Math.abs(state.mouse.y)) / 2);
      meshRef.current.scale.setScalar(1 + (mouseFactor * 0.2));
    }
  });

  return (
    <group ref={meshRef}>
      {particles.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshBasicMaterial color="#ff0000" />
        </mesh>
      ))}
      {/* Lines between particles */}
      {particles.map((p, i) => (
        i % 5 === 0 && (
          <line key={`l-${i}`}>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                count={2}
                array={new Float32Array([p.x, p.y, p.z, particles[(i + 1) % count].x, particles[(i + 1) % count].y, particles[(i + 1) % count].z])}
                itemSize={3}
                args={[new Float32Array([p.x, p.y, p.z, particles[(i + 1) % count].x, particles[(i + 1) % count].y, particles[(i + 1) % count].z]), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color="#ff0000" transparent opacity={0.2} />
          </line>
        )
      ))}
    </group>
  );
}
