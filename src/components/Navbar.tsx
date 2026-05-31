import { Code2 } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-1.5 rounded-lg group-hover:bg-slate-800 dark:group-hover:bg-slate-100 transition-colors">
             <Code2 size={24} />
          </div>
          <span className="font-display font-bold text-xl text-slate-900 dark:text-white tracking-tight">
            khcode
          </span>
        </a>
        
        <div className="flex items-center gap-4 md:gap-8">
          <div className="hidden md:flex items-center gap-8">
            <a href="#portfolio" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              Portfolio
            </a>
            <a href="#team" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              Team
            </a>
            <a href="#contact" className="text-sm font-medium px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-md hover:bg-slate-800 dark:hover:bg-slate-100 transition-colors">
              Contact Us
            </a>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}

