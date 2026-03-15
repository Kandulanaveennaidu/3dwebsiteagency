import { Environment } from '@react-three/drei';

export const LightingSetup = () => {
  return (
    <>
      <ambientLight intensity={0.2} color="#ffffff" />
      <directionalLight 
        position={[10, 20, 10]} 
        intensity={2.5} 
        color="#00ffff"
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      <directionalLight 
        position={[-10, 10, -10]} 
        intensity={1.5} 
        color="#ff00ff"
      />
      <pointLight position={[0, -5, 5]} intensity={5} color="#00f0ff" distance={20} />
      
      <Environment preset="night" background={false} />
    </>
  );
};
