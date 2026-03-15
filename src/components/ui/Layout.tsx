

export const Layout = () => {
  return (
    <div className="relative z-10 w-full min-h-screen pt-20">
      <nav className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 mix-blend-difference">
        <div className="flex items-center gap-4">
          {/* Logo placeholder, user can drop logo.png in public folder */}
          <img src="/logo.png" alt="Vitel Global Logo" className="h-8 w-auto object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <div className="text-2xl font-bold tracking-tighter text-white uppercase">VITEL<span className="text-gradient">GLOBAL</span></div>
        </div>
        <div className="flex gap-8 text-sm font-medium tracking-wide text-white/70">
          <a href="#about" className="hover:text-white transition-colors">ABOUT</a>
          <a href="#features" className="hover:text-white transition-colors">FEATURES</a>
          <a href="#technology" className="hover:text-white transition-colors">TECH</a>
          <a href="#contact" className="hover:text-white transition-colors">CONTACT</a>
        </div>
      </nav>

      {/* Sections placeholders */}
      <section id="hero" className="h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-6 relative">
            <span className="relative z-10 text-white mix-blend-overlay">FUTURE</span>
            <span className="absolute left-0 top-0 w-full h-full text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600 blur-sm opacity-50">FUTURE</span>
          </h1>
          <p className="text-xl text-white/60 max-w-2xl mx-auto font-light">
            A cinematic 3D web experience powered by React Three Fiber and WebGL.
          </p>
        </div>
      </section>

      <section id="about" className="h-screen flex items-center justify-start p-24">
        <div className="max-w-xl glassmorphism p-12 rounded-3xl">
          <h2 className="text-4xl font-bold mb-6 text-gradient">IMMERSIVE WORLDS</h2>
          <p className="text-lg text-white/80 leading-relaxed">
            We build digital experiences that push the boundaries of what is possible on the web. 
            Blending high-end 3D graphics with seamless interactivity.
          </p>
        </div>
      </section>

      <section id="features" className="min-h-screen py-32 px-24">
        <h2 className="text-5xl font-bold mb-16 text-center">CORE PLATFORM</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Realtime Analytics", text: "Process millions of events with zero latency." },
            { title: "Global Network", text: "Distributed infrastructure across 45 edge regions." },
            { title: "Quantum Secure", text: "Next-generation encryption for all your data." }
          ].map((feature, i) => (
            <div key={i} className="glassmorphism p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-500 cursor-pointer">
              <h3 className="text-xl font-bold mb-4 text-cyan-300">{feature.title}</h3>
              <p className="text-white/60">{feature.text}</p>
            </div>
          ))}
        </div>
      </section>
      
      <section id="technology" className="h-screen flex items-center justify-end p-24">
        <div className="max-w-xl text-right">
          <h2 className="text-5xl font-black mb-6">WEBGL<br/>ARCHITECTS</h2>
          <p className="text-xl text-white/60 font-light mb-8">
            Utilizing the full power of the GPU directly in the browser to deliver 60fps cinematic quality graphics on any device.
          </p>
          <button className="px-8 py-4 bg-white/10 border border-white/20 rounded-full hover:bg-white hover:text-black transition-colors duration-300 font-bold tracking-widest">
            EXPLORE TECH
          </button>
        </div>
      </section>

      <section id="product" className="min-h-screen py-32 px-12 md:px-24 flex flex-col justify-center">
        <h2 className="text-5xl font-bold mb-16 text-center text-gradient">INTERACTIVE SHOWCASE</h2>
        <div className="w-full h-96 glassmorphism rounded-3xl flex items-center justify-center border border-cyan-500/30 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
          <p className="text-2xl font-light text-white/50 z-10">Scroll to rotate product</p>
        </div>
      </section>

      <section id="services" className="py-32 px-12 md:px-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">OUR <span className="text-purple-400">SERVICES</span></h2>
          <div className="space-y-6">
            {[
              "Immersive Web Design",
              "Three.js & WebGL Development",
              "Creative Direction",
              "Performance Optimization"
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-8 glassmorphism hover:bg-white/5 transition-colors cursor-pointer group">
                <span className="text-2xl font-light">{s}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400">→</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-32 px-12 md:px-24">
        <h2 className="text-4xl font-bold mb-16 text-center">ACCESS & PRICING</h2>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-5xl mx-auto">
          <div className="flex-1 glassmorphism p-12 rounded-3xl flex flex-col border border-white/10">
            <h3 className="text-2xl mb-2">PRO</h3>
            <div className="text-5xl font-black mb-6">$4,999<span className="text-lg text-white/50 font-normal">/mo</span></div>
            <ul className="mb-8 space-y-4 text-white/70 flex-1">
              <li>&rarr; Dedicated GPU rendering</li>
              <li>&rarr; Unlimited API calls</li>
              <li>&rarr; 24/7 Priority support</li>
            </ul>
            <button className="w-full py-4 bg-white text-black font-bold tracking-widest rounded-full hover:bg-cyan-400 transition-colors">GET STARTED</button>
          </div>
          <div className="flex-1 glassmorphism p-12 rounded-3xl flex flex-col border border-cyan-500/50 shadow-[0_0_50px_rgba(0,255,255,0.1)]">
            <h3 className="text-2xl mb-2 text-cyan-300">ENTERPRISE</h3>
            <div className="text-5xl font-black mb-6">Custom</div>
            <ul className="mb-8 space-y-4 text-white/70 flex-1">
              <li>&rarr; Dedicated infrastructure</li>
              <li>&rarr; Custom shaders & models</li>
              <li>&rarr; On-premise deployment</li>
            </ul>
            <button className="w-full py-4 bg-transparent border border-cyan-400 text-cyan-400 font-bold tracking-widest rounded-full hover:bg-cyan-400 hover:text-black transition-colors">CONTACT SALES</button>
          </div>
        </div>
      </section>

      <section id="contact" className="min-h-screen flex flex-col items-center justify-center p-12">
        <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 text-center text-white mix-blend-overlay">INITIATE SEQUENCE</h2>
        <p className="text-xl text-white/50 mb-12 text-center max-w-xl">Ready to build the future of the web? Drop us a line and let's create something extraordinary.</p>
        <button className="px-12 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full font-bold tracking-[0.2em] text-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(0,255,255,0.3)]">
          SEND MESSAGE
        </button>
      </section>

      <footer className="py-12 border-t border-white/10 text-center text-white/40 text-sm">
        <p>VITEL GLOBAL &copy; 2026. THE ULTIMATE BUSINESS CLOUD VOICE & DATA SERVICES.</p>
      </footer>
    </div>
  );
};
