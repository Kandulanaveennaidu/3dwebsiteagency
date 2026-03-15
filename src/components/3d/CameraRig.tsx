import { useFrame } from '@react-three/fiber';
import { useStore } from '../../store/useStore';
import * as THREE from 'three';

export const CameraRig = () => {
  const scrollProgress = useStore((state) => state.scrollProgress);

  useFrame((state) => {
    // We animate the camera position and lookAt based on scroll progress.
    // Progress goes from 0 to 1 over the whole page.
    
    // Smooth interpolation for scroll
    const currentY = THREE.MathUtils.lerp(state.camera.position.y, -scrollProgress * 20, 0.05);
    const currentZ = THREE.MathUtils.lerp(state.camera.position.z, 10 - scrollProgress * 5, 0.05);
    const currentX = THREE.MathUtils.lerp(state.camera.position.x, Math.sin(scrollProgress * Math.PI * 2) * 2, 0.05);

    state.camera.position.set(currentX, currentY, currentZ);
    state.camera.lookAt(0, currentY - 2, 0);
  });

  return null;
};
