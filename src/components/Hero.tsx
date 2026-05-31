import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import type { MouseEvent } from 'react';
import { TechLogos } from './TechLogos';

export function Hero() {
  const cursorX = useMotionValue(-320);
  const cursorY = useMotionValue(-320);
  const smoothX = useSpring(cursorX, { stiffness: 720, damping: 42, mass: 0.35 });
  const smoothY = useSpring(cursorY, { stiffness: 720, damping: 42, mass: 0.35 });
  const candlelight = useMotionTemplate`radial-gradient(ellipse 420px 340px at ${smoothX}px ${smoothY}px, rgba(255, 248, 210, 0.8) 0%, rgba(251, 191, 36, 0.28) 26%, rgba(249, 115, 22, 0.1) 58%, rgba(249, 115, 22, 0.03) 78%, transparent 100%)`;
  const candleCore = useMotionTemplate`radial-gradient(ellipse 150px 125px at ${smoothX}px ${smoothY}px, rgba(255, 255, 238, 0.78) 0%, rgba(253, 224, 71, 0.22) 36%, rgba(251, 146, 60, 0.06) 72%, transparent 100%)`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    cursorX.set(event.clientX - bounds.left);
    cursorY.set(event.clientY - bounds.top);
  };

  const handleMouseLeave = () => {
    cursorX.set(-320);
    cursorY.set(-320);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[90vh] flex flex-col items-center justify-center pt-20 overflow-hidden bg-[#020617]"
    >
      <TechLogos />

      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-[1] pointer-events-none mix-blend-screen blur-xl"
        style={{ backgroundImage: candlelight }}
        animate={{ opacity: [0.72, 0.92, 0.78, 1, 0.74] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-[2] pointer-events-none mix-blend-screen blur-md"
        style={{ backgroundImage: candleCore }}
        animate={{ opacity: [0.7, 1, 0.82, 0.94, 0.68] }}
        transition={{ duration: 1.45, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <div className="container px-6 mx-auto relative z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block py-1 px-3 rounded-full bg-slate-800/80 text-slate-300 text-sm font-medium tracking-wide mb-6 backdrop-blur-sm">
            khcode | Engineering Excellence
          </span>
          <h1 className="text-5xl md:text-7xl font-display font-bold tracking-tight text-white mb-8 leading-tight">
            Building High-Quality, <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-slate-200 to-white">
              Scalable Applications
            </span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            We are a dedicated Khmer software developer team committed to excellence. 
            From elegant user interfaces to robust backend architectures, we craft 
            solutions that drive business success.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#portfolio"
              className="px-8 py-4 bg-white text-slate-900 rounded-lg font-medium hover:bg-amber-100 transition-colors w-full sm:w-auto"
            >
              View Our Work
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 bg-slate-900/80 text-white border border-slate-700 rounded-lg font-medium hover:bg-slate-800 transition-colors w-full sm:w-auto backdrop-blur-sm"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
