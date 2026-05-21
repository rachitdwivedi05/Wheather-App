import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      className="inline-flex h-11 items-center gap-2 rounded-2xl border border-white/50 bg-white/70 px-4 text-sm font-bold text-slate-800 shadow-lg shadow-slate-900/5 backdrop-blur-xl transition-colors hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
    >
      {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      <span>{isDark ? 'Light' : 'Dark'}</span>
    </motion.button>
  );
}
