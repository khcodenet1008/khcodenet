import { Code2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-8 bg-slate-50 dark:bg-slate-950 text-slate-500 border-t border-slate-200 dark:border-white/10 text-sm text-center transition-colors duration-300">
      <div className="container px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Code2 size={20} />
          <span className="font-display font-medium text-slate-900 dark:text-slate-300 transition-colors duration-300">khcode</span>
        </div>
        <p>&copy; {new Date().getFullYear()} khcode team. All rights reserved.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors duration-300">Twitter</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors duration-300">GitHub</a>
          <a href="#" className="hover:text-slate-900 dark:hover:text-slate-300 transition-colors duration-300">Dribbble</a>
        </div>
      </div>
    </footer>
  );
}
