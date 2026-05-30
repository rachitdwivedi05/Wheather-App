import { CalendarDays, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { formatDateTime, formatTemperature, getConditionKey, getWeatherCardGradient } from '../utils/weather';
import { WeatherIcon } from './WeatherIcon';

export function CurrentWeatherCard({ weather }) {
  const condition = weather.weather?.[0]?.description ?? 'Current conditions';
  const icon = weather.weather?.[0]?.icon;
  const conditionKey = getConditionKey(weather);

  return (
    <motion.article
      className="relative min-h-[390px] min-w-0 overflow-hidden rounded-[2rem] border border-white/40 bg-slate-950 p-5 text-white shadow-2xl shadow-slate-950/20 dark:border-white/10 sm:p-6 lg:col-span-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${getWeatherCardGradient(conditionKey)}`} />
      <div className="absolute inset-0 weather-card-atmosphere" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-slate-950/70 to-transparent" />
      <div className="relative z-10 flex h-full min-h-[340px] min-w-0 flex-col justify-between">
        <div className="flex items-start justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full bg-white/15 px-3 py-2 text-sm font-bold backdrop-blur-xl">
              <MapPin size={16} aria-hidden="true" />
              <span className="truncate">{weather.name}, {weather.sys.country}</span>
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/65">Now</p>
            <h2 className="mt-2 text-2xl font-black capitalize leading-tight sm:text-3xl">{condition}</h2>
          </div>
          <WeatherIcon icon={icon} description={condition} className="h-24 w-24 shrink-0 drop-shadow-2xl sm:h-36 sm:w-36" />
        </div>

        <div className="grid min-w-0 gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
          <div className="min-w-0">
            <div className="text-6xl font-black leading-none sm:text-[6.5rem]">
              {formatTemperature(weather.main.temp)}
            </div>
            <p className="mt-2 text-lg font-bold text-white/75">
              Feels like {formatTemperature(weather.main.feels_like)}
            </p>
          </div>
          <div className="min-w-0 rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-sm font-bold text-white/70">
              <CalendarDays size={16} aria-hidden="true" />
              Local time
            </div>
            <p className="mt-2 text-base font-black leading-snug sm:text-lg">{formatDateTime(weather.dt, weather.timezone)}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
