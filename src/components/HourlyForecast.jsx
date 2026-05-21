import { motion } from 'framer-motion';
import { CloudSun } from 'lucide-react';
import { formatTemperature, formatTime } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

export function HourlyForecast({ items, timezone }) {
  return (
    <section className="rounded-[2rem] border border-white/55 bg-white/60 p-5 shadow-2xl shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/45">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-600 dark:text-cyan-300">Next hours</p>
          <h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white">Hourly forecast</h2>
        </div>
        <CloudSun className="text-cyan-500" size={24} aria-hidden="true" />
      </div>

      <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-2 scrollbar-soft" aria-label="Hourly forecast">
        {items.length === 0 && (
          <p className="rounded-2xl bg-white/60 px-4 py-3 text-sm font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-300">
            Hourly forecast is unavailable.
          </p>
        )}
        {items.map((item, index) => (
          <motion.article
            key={`${item.dt}-${index}`}
            className="min-w-32 snap-start rounded-3xl border border-white/60 bg-white/70 p-4 text-center shadow-lg shadow-slate-900/5 transition-shadow hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-white/8"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.035 }}
            whileHover={{ y: -5 }}
          >
            <p className="text-sm font-bold text-slate-500 dark:text-slate-300">{formatTime(item.dt, timezone)}</p>
            <WeatherIcon icon={item.icon} description={item.description} className="mx-auto my-1 h-16 w-16" />
            <p className="text-2xl font-black text-slate-950 dark:text-white">{formatTemperature(item.temp)}</p>
            <p className="mt-1 text-xs font-semibold capitalize text-slate-500 dark:text-slate-400">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
