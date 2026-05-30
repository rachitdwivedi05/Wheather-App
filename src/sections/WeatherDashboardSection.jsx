import { motion } from 'framer-motion';
import { CurrentWeatherCard } from '../components/CurrentWeatherCard';
import { DailyForecast } from '../components/DailyForecast';
import { HourlyForecast } from '../components/HourlyForecast';
import { MetricsGrid } from '../components/MetricsGrid';

export function WeatherDashboardSection({
  airQuality,
  dailyForecast,
  hourlyForecast,
  oneCall,
  weather,
}) {
  return (
    <motion.div
      key={`${weather.id}-${weather.dt}`}
      className="grid min-w-0 gap-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <section className="grid min-w-0 gap-4 lg:grid-cols-12" aria-label="Current weather and metrics">
        <CurrentWeatherCard weather={weather} />
        <MetricsGrid
          weather={weather}
          airQuality={airQuality}
          oneCall={oneCall}
        />
      </section>
      <HourlyForecast items={hourlyForecast} timezone={weather.timezone} />
      <DailyForecast items={dailyForecast} timezone={weather.timezone} />
    </motion.div>
  );
}
