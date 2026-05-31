import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { ExternalLink, Github, Castle, Code2, Terminal, Database, Blocks, Hexagon, Compass, Cpu } from 'lucide-react';
import { useRef } from 'react';
import type { ElementType, Key, MouseEvent } from 'react';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack headless e-commerce solution built with React, Node.js, and PostgreSQL. Features real-time inventory tracking and scalable checkout.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    bgGradient: 'from-blue-100 to-cyan-100 dark:from-blue-900/40 dark:to-cyan-900/40',
  },
  {
    title: 'Financial Dashboard',
    description: 'Real-time analytics dashboard for enterprise clients. Processes millions of data points per day to deliver actionable financial insights.',
    tags: ['TypeScript', 'Vue.js', 'Go', 'GraphQL'],
    bgGradient: 'from-emerald-100 to-teal-100 dark:from-emerald-900/40 dark:to-teal-900/40',
  },
  {
    title: 'Logistics Tracker',
    description: 'Mobile-first application for managing delivery fleets. Includes route optimization, live tracking, and driver management interfaces.',
    tags: ['React Native', 'Firebase', 'Google Maps API'],
    bgGradient: 'from-orange-100 to-amber-100 dark:from-orange-900/40 dark:to-amber-900/40',
  },
  {
    title: 'EdTech Portal',
    description: 'Interactive learning management system supporting video streaming, rich text collaboration, and real-time student assessments.',
    tags: ['Next.js', 'WebRTC', 'Tailwind CSS'],
    bgGradient: 'from-purple-100 to-pink-100 dark:from-purple-900/40 dark:to-pink-900/40',
  }
];

const parallaxIcons = [
  { id: 1, icon: Castle, size: 60, startX: 10, startY: 20, zDepth: 1.5, color: '#f43f5e' },
  { id: 2, icon: Code2, size: 40, startX: 80, startY: 15, zDepth: 0.5, color: '#f59e0b' },
  { id: 3, icon: Terminal, size: 50, startX: 20, startY: 70, zDepth: 1.2, color: '#10b981' },
  { id: 4, icon: Database, size: 45, startX: 90, startY: 80, zDepth: 0.8, color: '#3b82f6' },
  { id: 5, icon: Castle, size: 80, startX: 70, startY: 40, zDepth: 2.5, color: '#8b5cf6' },
  { id: 6, icon: Blocks, size: 55, startX: 30, startY: 40, zDepth: 1.8, color: '#ec4899' },
  { id: 7, icon: Hexagon, size: 30, startX: 50, startY: 10, zDepth: 0.3, color: '#14b8a6' },
  { id: 8, icon: Compass, size: 65, startX: 50, startY: 85, zDepth: 2.0, color: '#f97316' },
  { id: 9, icon: Cpu, size: 70, startX: 85, startY: 60, zDepth: 3.0, color: '#06b6d4' },
  { id: 10, icon: Code2, size: 90, startX: 5, startY: 85, zDepth: 2.8, color: '#ef4444' },
  { id: 11, icon: Castle, size: 45, startX: 40, startY: 55, zDepth: 0.7, color: '#84cc16' },
];

function ParallaxIcon({ 
  icon: Icon, size, startX, startY, zDepth, color, smoothX, smoothY 
}: { 
  key?: Key, icon: ElementType, size: number, startX: number, startY: number, zDepth: number, color: string, smoothX: MotionValue<number>, smoothY: MotionValue<number>
}) {
  const x = useTransform(smoothX, [0, 1], [60 * zDepth, -60 * zDepth]);
  const y = useTransform(smoothY, [0, 1], [60 * zDepth, -60 * zDepth]);

  return (
    <motion.div 
      className="absolute flex items-center justify-center opacity-60 dark:opacity-40 mix-blend-multiply dark:mix-blend-screen pointer-events-none drop-shadow-sm"
      style={{ left: `${startX}%`, top: `${startY}%`, x, y, color }}
    >
       <Icon size={size} strokeWidth={1.5} />
    </motion.div>
  );
}

function ProjectCard({ project, index, scrollProgress }: { key?: Key, project: typeof projects[0], index: number, scrollProgress: MotionValue<number> }) {
  const enterStart = 0.12 + index * 0.055;
  const enterEnd = enterStart + 0.14;
  const opacity = useTransform(scrollProgress, [enterStart, enterEnd, 0.72, 0.92], [0, 1, 1, 0]);
  const x = useTransform(scrollProgress, [enterStart, enterEnd], [140, 0]);

  return (
    <motion.div
      style={{ opacity, x }}
      className="bg-white/80 dark:bg-slate-950/80 backdrop-blur-md p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow group relative overflow-hidden"
    >
      {/* Background Gradient */}
      <div className={`absolute -inset-10 bg-gradient-to-br ${project.bgGradient} opacity-20 dark:opacity-10 group-hover:opacity-30 dark:group-hover:opacity-20 transition-opacity duration-500`} />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <h3 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <div className="flex gap-3 text-slate-400">
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors" aria-label={`View ${project.title} source code`}>
              <Github size={20} />
            </a>
            <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors" aria-label={`Visit ${project.title} live site`}>
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
        
        <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed flex-grow">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map(tag => (
            <span 
              key={tag}
              className="px-3 py-1 bg-white/60 dark:bg-slate-900/40 backdrop-blur-md text-slate-700 dark:text-slate-300 text-xs font-semibold rounded-md font-mono border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const headingOpacity = useTransform(scrollYProgress, [0.05, 0.2, 0.72, 0.9], [0, 1, 1, 0]);
  const headingY = useTransform(scrollYProgress, [0.05, 0.2], [-70, 0]);
  const iconLayerOpacity = useTransform(scrollYProgress, [0.04, 0.16, 0.7, 0.92], [0, 1, 1, 0]);

  const smoothConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const smoothX = useSpring(mouseX, smoothConfig);
  const smoothY = useSpring(mouseY, smoothConfig);

  const handleMouseMove = (e: MouseEvent) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section 
      id="portfolio" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative py-24 bg-slate-50 dark:bg-slate-900 overflow-hidden"
    >
      <motion.div className="absolute inset-0 z-0 pointer-events-none" style={{ opacity: iconLayerOpacity }}>
        {parallaxIcons.map(item => (
           <ParallaxIcon 
             key={item.id}
             icon={item.icon}
             size={item.size}
             startX={item.startX}
             startY={item.startY}
             zDepth={item.zDepth}
             color={item.color}
             smoothX={smoothX}
             smoothY={smoothY}
           />
        ))}
      </motion.div>

      <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: iconLayerOpacity }}>
        <motion.div
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.10] bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500"
          style={{ backgroundSize: '400% 400%' }}
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
        />
      </motion.div>
      
      <div className="container px-6 mx-auto max-w-7xl relative z-10">
        <motion.div className="text-center mb-16" style={{ opacity: headingOpacity, y: headingY }}>
          <motion.h2 
            className="text-3xl md:text-5xl font-display font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-500 inline-block drop-shadow-sm"
            style={{ backgroundSize: '200% 200%' }}
            animate={{
              backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
            }}
            transition={{
              duration: 8,
              ease: "linear",
              repeat: Infinity,
            }}
          >
            Selected Work
          </motion.h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg drop-shadow-sm">
            A glimpse into the applications we've engineered. We pride ourselves on clean code, 
            performant systems, and intuitive design.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} scrollProgress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
