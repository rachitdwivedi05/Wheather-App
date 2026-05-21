import { motion } from 'framer-motion';
import { CalendarDays } from 'lucide-react';
import { formatDay, formatTemperature } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

export function DailyForecast({ items, timezone }) {
  return (
    <section className="rounded-[2rem] border border-white/55 bg-white/60 p-5 shadow-2xl shadow-slate-900/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/45">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-violet-600 dark:text-violet-300">Outlook</p>
          <h2 className="mt-1 text-xl font-black text-slate-950 dark:text-white">7-day forecast</h2>
        </div>
        <CalendarDays className="text-violet-500" size={24} aria-hidden="true" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 2xl:grid-cols-7">
        {items.length === 0 && (
          <p className="rounded-2xl bg-white/60 px-4 py-3 text-sm font-semibold text-slate-500 dark:bg-white/10 dark:text-slate-300">
            Daily forecast is unavailable.
          </p>
        )}
        {items.map((item, index) => (
          <motion.article
            key={`${item.dt}-${index}`}
            className="rounded-3xl border border-white/60 bg-white/70 p-4 shadow-lg shadow-slate-900/5 transition-shadow hover:shadow-cyan-500/10 dark:border-white/10 dark:bg-white/8"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.045 }}
            whileHover={{ y: -5 }}
          >
            <p className="text-sm font-black text-slate-900 dark:text-white">{formatDay(item.dt, timezone)}</p>
            <WeatherIcon icon={item.icon} description={item.description} className="my-1 h-16 w-16" />
            <p className="text-lg font-black text-slate-950 dark:text-white">
              {formatTemperature(item.max)} <span className="text-sm text-slate-400">{formatTemperature(item.min)}</span>
            </p>
            <p className="mt-1 text-xs font-semibold capitalize text-slate-500 dark:text-slate-400">{item.description}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
