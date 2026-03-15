import { EffectComposer, Bloom, DepthOfField, Vignette } from '@react-three/postprocessing';

export const Effects = () => {
  return (
    <EffectComposer multisampling={4}>
      <Bloom 
        luminanceThreshold={0.5} 
        luminanceSmoothing={0.9} 
        intensity={1.2} 
        mipmapBlur
      />
      <DepthOfField 
        focusDistance={0.015} 
        focalLength={0.02} 
        bokehScale={2} 
        height={480} 
      />
      <Vignette eskil={false} offset={0.1} darkness={1.1} />
    </EffectComposer>
  );
};
