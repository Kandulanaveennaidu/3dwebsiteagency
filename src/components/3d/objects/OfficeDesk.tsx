import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useStore } from '../../../store/useStore';
// @ts-ignore
import deskModelUrl from '../../../assets/Meshy_AI_Modern_Office_Desk_Ph_0315120928_texture.glb?url';

export const OfficeDesk = () => {
  const group = useRef<THREE.Group>(null);
  const { scene } = useGLTF(deskModelUrl);
  
  // Use viewport to determine if mobile
  const { viewport } = useThree();
  const isMobile = viewport.width < 5; 
  
  // Dramatically increase the base scale so it looks BIG
  const baseScale = isMobile ? 2.5 : 4.5;
  // Bring it closer to the camera (Z = -3 instead of -5)
  const positionOffset = isMobile ? [0, -1.5, -3] as [number, number, number] : [0, -2.5, -3] as [number, number, number];

  useFrame((state) => {
    if (group.current) {
      // Base gentle breathing
      const breathe = Math.sin(state.clock.elapsedTime * 1.5) * 0.1;

      /* 
       * Global Scroll Animation Choreography
       */
      const currentScroll = useStore.getState().scrollProgress;
      
      // Interpolate X position - severely reduce movement radius so it stays central and visible
      const multiplierX = isMobile ? 0.8 : 1.8;
      const targetX = Math.sin(currentScroll * Math.PI * 4) * multiplierX;
      
      // Interpolate Z (depth/scale) - don't let it go too far back! Keep it between -2 and -4
      const targetZ = -3 + Math.sin(currentScroll * Math.PI * 2) * 1.0;
      
      // Spin the model dynamically with scroll
      // Full 360 rotation over the entire scroll
      const targetRotY = currentScroll * Math.PI * 2; 
      // Keep tilt moderate
      const targetRotX = currentScroll * Math.PI * 0.25;

      // Smoothly damp towards the target scroll values
      group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, targetX, 0.05);
      group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.05);
      
      // Keep Y locked to the breathe + camera vertical tracking (-20 total scroll length from CameraRig)
      const targetY = (breathe + positionOffset[1]) - (currentScroll * 20);
      group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, 0.1);
      
      group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRotY, 0.05);
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRotX, 0.05);
    }
  });

  // Apply a custom material style to make it look cinematic and fit the dark theme
  scene.traverse((child) => {
    if ((child as THREE.Mesh).isMesh) {
      const mesh = child as THREE.Mesh;
      if (mesh.material) {
        // Enhance the existing material slightly without making it completely metallic
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.envMapIntensity = 1.2; 
        mat.needsUpdate = true;
      }
    }
  });

  return (
    <group ref={group} position={positionOffset}>
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.5}>
        <primitive object={scene} scale={baseScale} />
      </Float>
    </group>
  );
};
