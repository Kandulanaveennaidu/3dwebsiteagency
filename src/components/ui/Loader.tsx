import { useProgress } from '@react-three/drei';
import { useEffect, useState } from 'react';

export const Loader = () => {
  const { progress, active } = useProgress();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Wait a brief moment after progress hits 100% to ensure shaders compile
    if (!active && progress === 100) {
      setTimeout(() => setIsVisible(false), 1000);
    }
  }, [progress, active]);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050505] transition-opacity duration-1000 ${progress === 100 && !active ? 'opacity-0' : 'opacity-100'}`}>
      <div className="text-3xl font-bold tracking-[0.3em] text-white uppercase mb-8">
        VITEL<span className="text-[#FF8C00]">GLOBAL</span>
      </div>
      <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden relative">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#FF8C00] to-[#FFA500] transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="mt-4 text-white/50 text-sm font-light tracking-widest text-center">
        {progress < 100 ? `LOADING 3D ASSETS: ${Math.round(progress)}%` : 'INITIALIZING ENVIRONMENT...'}
      </div>
    </div>
  );
};
