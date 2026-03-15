import { Canvas } from '@react-three/fiber';
import { CameraRig } from './CameraRig';
import { LightingSetup } from './LightingSetup';
import { Effects } from './Effects';
import { OfficeDesk } from './objects/OfficeDesk';
import { ParticleSystem } from './effects/ParticleSystem';
import { BackgroundGradient } from './effects/BackgroundGradient';

export const SceneExperience = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: false, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <BackgroundGradient />
        <OfficeDesk />
        <ParticleSystem />
        
        <CameraRig />
        <LightingSetup />
        <Effects />
      </Canvas>
    </div>
  );
};
