import { useEffect, useState } from 'react';
import type { ElementType } from 'react';
import { motion } from 'motion/react';
import { 
  Code2, Terminal, Cpu, Database, Monitor, Globe, Smartphone, Cloud,
  Wifi, Server, HardDrive, Layers, Command, Braces, Hash, Fingerprint,
  Box, Blocks, Hexagon, Component, GitBranch, AppWindow, FileCode2,
  Binary, Compass
} from 'lucide-react';

const ICONS = [
  Code2, Terminal, Cpu, Database, Monitor, Globe, Smartphone, Cloud,
  Wifi, Server, HardDrive, Layers, Command, Braces, Hash, Fingerprint,
  Box, Blocks, Hexagon, Component, GitBranch, AppWindow, FileCode2,
  Binary, Compass
];

interface FloatingItem {
  id: number;
  Icon: ElementType;
  size: number;
  startX: number;
  startY: number;
  moveX: number[];
  moveY: number[];
  duration: number;
  delay: number;
  colorStart: number;
  opacity: number;
}

export function TechLogos() {
  const [items, setItems] = useState<FloatingItem[]>([]);

  useEffect(() => {
    const newItems = ICONS.map((Icon, i) => {
      const colorStart = Math.floor(Math.random() * 360);
      return {
        id: i,
        Icon,
        size: 30 + Math.random() * 60, // 30 to 90px
        startX: Math.random() * 100, // vw
        startY: Math.random() * 100, // vh
        moveX: [0, (Math.random() - 0.5) * 400, (Math.random() - 0.5) * 400, 0],
        moveY: [0, (Math.random() - 0.5) * 400, (Math.random() - 0.5) * 400, 0],
        duration: 25 + Math.random() * 25, // 25 to 50 seconds
        delay: Math.random() * -50, // negative delay so they start already moving
        colorStart,
        opacity: 0.15 + Math.random() * 0.35, // 0.15 to 0.50 opacity
      };
    });
    setItems(newItems);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute mix-blend-screen drop-shadow-[0_0_10px_currentColor]"
          style={{ 
            left: `${item.startX}%`, 
            top: `${item.startY}%`,
            opacity: item.opacity
          }}
          animate={{
            x: item.moveX,
            y: item.moveY,
            rotate: [0, 180, 360],
            color: [
              `hsl(${item.colorStart}, 90%, 60%)`,
              `hsl(${(item.colorStart + 120) % 360}, 90%, 60%)`,
              `hsl(${(item.colorStart + 240) % 360}, 90%, 60%)`,
              `hsl(${item.colorStart}, 90%, 60%)`,
            ]
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            ease: "linear",
            delay: item.delay
          }}
        >
          <item.Icon size={item.size} strokeWidth={1.5} />
        </motion.div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950/85 pointer-events-none" />
    </div>
  );
}
