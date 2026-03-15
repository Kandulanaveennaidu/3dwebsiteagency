import * as THREE from 'three';
import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float time;
  uniform vec2 resolution;
  uniform vec3 color1;
  uniform vec3 color2;
  uniform vec3 color3;
  varying vec2 vUv;

  // Modulo 289 without a division (only multiplications)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x*34.0)+1.0)*x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                        0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                       -0.577350269189626,  // -1.0 + 2.0 * C.x
                        0.024390243902439); // 1.0 / 41.0
    vec2 i  = floor(v + dot(v, C.yy) );
    vec2 x0 = v -   i + dot(i, C.xx);
    vec2 i1;
    i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
    vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
    m = m*m ;
    m = m*m ;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  void main() {
    vec2 uv = vUv;
    
    // Create slow, elegant fluid movement
    float t = time * 0.15;
    
    float noise1 = snoise(uv * 2.0 + vec2(t, t));
    float noise2 = snoise(uv * 3.0 - vec2(t * 1.5, -t));
    float noise3 = snoise(uv * 1.5 + vec2(-t, t * 0.5));
    
    float combined = (noise1 + noise2 + noise3) / 3.0; // Range roughly -1 to 1
    
    // Normalize to 0-1 for color mixing
    float mixVal = combined * 0.5 + 0.5;
    
    // Smooth cinematic multi-color gradient
    vec3 col = mix(color1, color2, smoothstep(0.0, 0.6, mixVal + uv.y * 0.5));
    col = mix(col, color3, smoothstep(0.4, 1.0, mixVal - uv.x * 0.3));
    
    // Add subtle vignette
    float dist = distance(uv, vec2(0.5));
    col *= smoothstep(0.8, 0.2, dist * 0.8);
    
    gl_FragColor = vec4(col, 1.0);
  }
`;

export const BackgroundGradient = () => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { viewport } = useThree();

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.time.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, 0, -40]} scale={[viewport.width * 10, viewport.height * 10, 1]} renderOrder={-1}>
      <planeGeometry />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          time: { value: 0 },
          resolution: { value: new THREE.Vector2(viewport.width, viewport.height) },
          color1: { value: new THREE.Color('#030105') }, // Extremely dark purple/black
          color2: { value: new THREE.Color('#3a1000') }, // Deep rich Vitel Orange
          color3: { value: new THREE.Color('#10051a') }  // Deep dark indigo
        }}
        depthWrite={false}
      />
    </mesh>
  );
};
