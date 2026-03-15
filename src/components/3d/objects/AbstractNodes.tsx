import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Icosahedron, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

export const AbstractNodes = () => {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.1;
      group.current.rotation.x = state.clock.elapsedTime * 0.05;
      
      // Floating animation
      group.current.position.y = Math.sin(state.clock.elapsedTime) * 0.5 - 5;
    }
  });

  return (
    <group ref={group}>
      <Icosahedron args={[2, 4]} position={[-3, 0, -5]}>
        <MeshDistortMaterial
          color="#00ffff"
          emissive="#004444"
          wireframe
          distort={0.4}
          speed={2}
          roughness={0}
        />
      </Icosahedron>
      
      <Icosahedron args={[1.5, 4]} position={[4, -2, -8]}>
        <MeshDistortMaterial
          color="#ff00ff"
          emissive="#440044"
          distort={0.6}
          speed={3}
          roughness={0.2}
          metalness={0.8}
        />
      </Icosahedron>

      <Icosahedron args={[3, 4]} position={[0, -10, -15]}>
        <MeshDistortMaterial
          color="#0000ff"
          wireframe={true}
          transparent
          opacity={0.3}
          distort={0.2}
          speed={1}
        />
      </Icosahedron>
    </group>
  );
};
