import { SmoothScroll } from './components/ui/SmoothScroll';
import { Layout } from './components/ui/Layout';
import { SceneExperience } from './components/3d/SceneExperience';
import { Loader } from './components/ui/Loader';

function App() {
  return (
    <>
      <Loader />
      <main className="w-full min-h-screen bg-[#050505] overflow-hidden relative selection:bg-cyan-500/30">
        <SceneExperience />
        <SmoothScroll>
          <Layout />
        </SmoothScroll>
      </main>
    </>
  );
}

export default App;
