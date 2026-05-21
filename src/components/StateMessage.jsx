import { motion } from 'framer-motion';
import { AlertTriangle, CloudSun, RotateCcw, SearchX } from 'lucide-react';

export function EmptyState() {
  return (
    <motion.section
      className="rounded-[2rem] border border-dashed border-white/60 bg-white/45 p-8 text-center shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/35"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-500">
        <CloudSun size={28} aria-hidden="true" />
      </div>
      <h2 className="text-2xl font-black text-slate-950 dark:text-white">Search for a city to begin</h2>
      <p className="mx-auto mt-2 max-w-xl text-sm font-medium leading-6 text-slate-500 dark:text-slate-300">
        Your dashboard will populate with live weather, hourly forecast, daily outlook, and environmental metrics.
      </p>
    </motion.section>
  );
}

export function ErrorState({ error, onRetry }) {
  const Icon = error?.type === 'not-found' ? SearchX : AlertTriangle;

  return (
    <motion.section
      className="rounded-[2rem] border border-rose-300/50 bg-rose-50/80 p-6 shadow-xl shadow-rose-950/5 backdrop-blur-2xl dark:border-rose-400/20 dark:bg-rose-950/30"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      role="alert"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-200">
          <Icon size={28} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-xl font-black text-rose-950 dark:text-white">{error?.title ?? 'Something went wrong'}</h2>
          <p className="mt-1 text-sm font-semibold leading-6 text-rose-700 dark:text-rose-100">{error?.message}</p>
        </div>
        </div>
        {onRetry && (
          <motion.button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-rose-600 px-4 text-sm font-black text-white shadow-lg shadow-rose-950/10 transition-colors hover:bg-rose-500"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Retry
          </motion.button>
        )}
      </div>
    </motion.section>
  );
}
