import React, { useRef, useEffect, useState } from 'react';
import { SplineScene } from './components/SplineScene';
import { OracleChat } from './components/OracleChat';
import { ContactForm } from './components/ContactForm';
import { StatsTicker as Features } from './components/StatsTicker';
import { Loader } from './components/Loader';
import { CustomCursor } from './components/CustomCursor';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, MousePointer2 } from 'lucide-react';

const WorkItem: React.FC<{ title: string; cat: string; year: string }> = ({ title, cat, year }) => (
  <motion.div 
    className="min-w-[85vw] md:min-w-[400px] h-[60vh] md:h-[500px] bg-zinc-900/40 border border-white/10 relative group overflow-hidden cursor-none transform-gpu hover-trigger"
    whileHover={{ scale: 0.98 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
  >
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-90" />
    
    {/* Hover Reveal Content */}
    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center text-white text-[10px] tracking-widest uppercase scale-0 group-hover:scale-100 transition-transform duration-300 delay-75 bg-white/5 backdrop-blur-none">
            View
        </div>
    </div>

    <div className="absolute bottom-0 left-0 p-8 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
      <div className="text-[10px] text-white/60 mb-3 tracking-widest uppercase border border-white/20 inline-block px-2 py-1 rounded-full">{cat}</div>
      <div className="text-3xl md:text-4xl font-display font-bold text-white mb-2">{title}</div>
      <div className="text-zinc-500 font-mono text-xs">{year}</div>
    </div>
    {/* Placeholder for project image - Optimized opacity for performance */}
    <div className={`absolute inset-0 bg-[url('https://source.unsplash.com/random/800x600?abstract&tech&${title}')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 transform-gpu group-hover:scale-105 opacity-60`} />
  </motion.div>
);

const ProcessStep: React.FC<{ num: string; title: string; desc: string }> = ({ num, title, desc }) => (
  <div className="flex gap-8 group hover-trigger border-t border-white/5 py-8 md:py-12 first:border-t-0 hover:bg-white/[0.02] transition-colors duration-300 px-4 -mx-4 rounded-xl transform-gpu cursor-none">
    <div className="font-display text-2xl md:text-4xl text-zinc-800 group-hover:text-white transition-colors duration-300">{num}</div>
    <div className="pl-4 md:pl-8">
      <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:translate-x-2 transition-transform duration-300 ease-out">{title}</h3>
      <p className="text-zinc-500 max-w-sm text-sm md:text-base leading-relaxed">{desc}</p>
    </div>
  </div>
);

const App: React.FC = () => {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(true);

  // Scroll to top on load
  useEffect(() => {
    if (!loading) {
      window.scrollTo(0, 0);
    }
  }, [loading]);
  
  return (
    <>
      <CustomCursor />

      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* 
        MAIN WRAPPER 
        - overflow-x-clip: Safely hides horizontal overflow without breaking vertical scroll on mobile/trackpad.
        - w-full: Ensures it takes full width.
        - z-10: Puts content layer above the background layer.
      */}
      <div 
        ref={containerRef} 
        className={`relative w-full min-h-screen bg-transparent text-white selection:bg-white/20 selection:text-white overflow-x-clip ${loading ? 'h-screen overflow-hidden' : ''}`}
      >
        
        {/* 3D Background - Fixed Position z-0 */}
        <SplineScene />

        {/* Global Grid Overlay - Fixed z-1 */}
        <div className="fixed inset-0 z-[1] bg-grid-pattern opacity-[0.05] pointer-events-none" />

        {/* Navigation - z-50 */}
        <nav className="fixed top-0 w-full z-50 px-6 py-8 mix-blend-exclusion pointer-events-none">
          <div className="flex justify-between items-center max-w-[1400px] mx-auto pointer-events-auto">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="font-display font-bold text-xl tracking-tighter cursor-pointer hover-trigger"
            >
                NEXUS
            </motion.div>
            <div className="hidden md:flex gap-12 text-[10px] font-mono tracking-widest uppercase">
              {['Services', 'Work', 'Protocol', 'Contact'].map((item, i) => (
                <motion.a 
                    key={item}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.8 + (i * 0.1) }}
                    href={`#${item.toLowerCase()}`} 
                    className="hover:text-white/60 transition-colors cursor-none relative group hover-trigger"
                >
                  {item}
                  <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
                </motion.a>
              ))}
            </div>
            <div className="w-8 h-8 md:hidden"></div>
          </div>
        </nav>

        {/* Main Content - z-10 puts it ABOVE the SplineScene */}
        <main className="relative z-10 flex flex-col w-full">
          
          {/* HERO SECTION */}
          <section className="min-h-screen w-full flex items-center justify-center px-6 relative overflow-hidden">
            <div className="max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 pt-20 lg:pt-0">
              <div className="lg:col-span-12 flex flex-col justify-center items-start lg:items-center text-left lg:text-center pointer-events-none">
                
                {!loading && (
                    <>
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="flex items-center gap-3 mb-8 mx-auto pointer-events-auto"
                    >
                        <span className="px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] tracking-[0.2em] uppercase text-zinc-400 backdrop-blur-none">
                        V5.0 Online
                        </span>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, scale: 0.95, letterSpacing: "0em" }}
                        animate={{ opacity: 1, scale: 1, letterSpacing: "-0.02em" }}
                        transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                        className="text-6xl md:text-8xl lg:text-[10rem] font-display font-bold leading-[0.9] tracking-tighter text-white"
                    >
                        DIGITAL<br />
                        REALITY
                    </motion.h1>
                    
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="mt-8 text-lg md:text-xl text-zinc-400 max-w-lg font-light leading-relaxed mx-auto"
                    >
                        Refining the digital landscape with neural intelligence and liquid motion.
                    </motion.p>
                    </>
                )}
              </div>
              
              <div className="absolute bottom-12 left-0 w-full flex justify-center pointer-events-none">
                 <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, y: [0, 10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="text-white/30"
                 >
                   <ArrowDown className="w-5 h-5" />
                 </motion.div>
              </div>
            </div>
          </section>

          {/* FEATURES SECTION - Increased transparency for 3D bleed-through */}
          <section id="services" className="py-24 md:py-32 px-6 bg-[#030305]/85 border-t border-white/5 relative z-20 backdrop-blur-none">
            <div className="max-w-[1400px] mx-auto">
              <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end border-b border-white/10 pb-8">
                <motion.h2 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl md:text-5xl font-display"
                >
                    Capabilities
                </motion.h2>
              </div>
              <Features />
            </div>
          </section>

          {/* WORK SECTION */}
          <section id="work" className="py-24 md:py-32 overflow-hidden bg-[#030305]/85 relative z-20">
            <div className="px-6 mb-12 max-w-[1400px] mx-auto flex items-end justify-between">
              <motion.h2 
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="text-4xl md:text-6xl font-display"
              >
                  Selected<br/>Works
              </motion.h2>
              <span className="hidden md:block text-zinc-500 font-mono text-sm">(2023 - 2024)</span>
            </div>
            
            <div className="flex gap-4 md:gap-8 overflow-x-auto px-6 pb-12 snap-x scrollbar-hide">
              <div className="snap-center shrink-0 w-[5vw] hidden md:block" /> 
              <WorkItem title="KINETIC FUND" cat="Fintech" year="2024" />
              <WorkItem title="AERO SYSTEMS" cat="Aerospace" year="2024" />
              <WorkItem title="VOID UI" cat="Design System" year="2023" />
              <WorkItem title="ECHO" cat="Generative Audio" year="2023" />
              <div className="snap-center shrink-0 w-[20vw] flex items-center justify-center border border-white/5 text-zinc-700 font-display text-2xl md:text-4xl hover:bg-white/5 transition-colors cursor-none hover-trigger min-h-[500px] bg-black/60">
                VIEW ARCHIVE
              </div>
            </div>
          </section>

          {/* PROCESS SECTION */}
          <section id="protocol" className="py-24 md:py-32 px-6 bg-[#050507]/90 relative z-20">
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
              <div className="lg:sticky lg:top-32 h-fit">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-4xl md:text-6xl font-display mb-8">The<br/>Protocol</h2>
                    <p className="text-zinc-400 text-base md:text-lg max-w-md leading-relaxed mb-8">
                    We've abandoned traditional linear workflows. Our "Cyclic Synth" method allows for rapid prototyping and real-time AI generation, ensuring the final output is always ahead of the curve.
                    </p>
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 text-white border border-white/20 px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all hover-trigger text-sm uppercase tracking-widest cursor-none"
                    >
                    <MousePointer2 size={14} />
                    Explore Methodology
                    </motion.button>
                </motion.div>
              </div>
              <div className="space-y-4">
                <ProcessStep num="01" title="Neural Discovery" desc="Ingesting brand parameters into our local models to identify unique aesthetic vectors." />
                <ProcessStep num="02" title="Rapid Synthesis" desc="Generative wireframing providing 20+ layout variations in the first sprint." />
                <ProcessStep num="03" title="Liquid Motion" desc="Implementation of physics-based interaction models using WebGL pipelines." />
                <ProcessStep num="04" title="System Handoff" desc="Component-based architecture delivery with automated documentation." />
              </div>
            </div>
          </section>

          {/* CONTACT SECTION */}
          <section id="contact" className="py-24 md:py-32 px-6 relative bg-[#030305]/85 z-20">
            <div className="max-w-[1400px] mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                {/* Left Col: Header & Form */}
                <div className="lg:col-span-7 space-y-12">
                  <div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl font-display tracking-tighter mb-6"
                    >
                        Start<br />Sequence
                    </motion.h2>
                    <p className="text-zinc-400 text-lg max-w-sm">
                      Initialize a project request via the encrypted form, or query our AI agent for immediate pricing estimates.
                    </p>
                  </div>
                  
                  <ContactForm />
                </div>
                
                {/* Right Col: AI Terminal */}
                <div className="lg:col-span-5 h-[500px] md:h-[600px] relative lg:sticky lg:top-32">
                  <div className="absolute -top-6 left-0 text-[10px] uppercase tracking-widest text-zinc-500 mb-2">Live Nexus Uplink</div>
                  <OracleChat />
                  
                  <div className="mt-8 flex gap-6 justify-center lg:justify-start">
                    {['Twitter', 'LinkedIn', 'Email'].map(social => (
                        <a key={social} href="#" className="text-xs font-mono uppercase tracking-widest text-zinc-600 hover:text-white transition-colors hover-trigger cursor-none">
                        {social}
                        </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="py-12 px-6 border-t border-white/5 bg-[#030305] flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest text-zinc-600 font-mono relative z-20 cursor-none">
            <div>Nexus Systems © 2024</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white transition-colors hover-trigger">Privacy</a>
              <a href="#" className="hover:text-white transition-colors hover-trigger">Terms</a>
            </div>
          </footer>

        </main>
      </div>
    </>
  );
};

export default App;