import { CloudSun } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeToggle } from './ThemeToggle';
import { SearchPanel } from './SearchPanel';

export function HeroSection(props) {
  return (
    <section className="relative z-40 min-w-0 overflow-visible rounded-[2rem] border border-white/55 bg-white/55 p-4 shadow-2xl shadow-slate-900/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/45 sm:p-5 lg:p-6">
      <div className="absolute inset-0 -z-10 rounded-[2.25rem] bg-gradient-to-br from-white/70 via-cyan-100/25 to-violet-200/30 dark:from-white/8 dark:via-cyan-400/5 dark:to-violet-500/10" />
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="min-w-0 max-w-3xl"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/65 px-3 py-2 text-xs font-black uppercase tracking-[0.22em] text-cyan-700 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-cyan-200">
            <CloudSun size={16} aria-hidden="true" />
            OpenWeather intelligence
          </div>
          <h1 className="max-w-4xl text-balance text-3xl font-black leading-[1.02] text-slate-950 dark:text-white sm:text-4xl lg:text-5xl">
            Weather App
          </h1>
          <p className="mt-3 max-w-2xl text-base font-medium leading-7 text-slate-600 dark:text-slate-300">
            Real-time conditions, forecasts, air quality, and atmosphere-aware visuals in one clean command center.
          </p>
        </motion.div>

        <div className="flex shrink-0 items-center gap-3 lg:pt-2">
          <ThemeToggle />
          <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-white/50 bg-white/70 text-amber-500 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-white/10 sm:flex">
            <CloudSun size={26} aria-hidden="true" />
          </div>
        </div>
      </div>

      <SearchPanel {...props} />
    </section>
  );
}
