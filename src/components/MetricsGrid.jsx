import { Activity, Droplets, Eye, Gauge, Leaf, Sunrise, Sunset, Wind, Zap } from 'lucide-react';
import { formatTime, getAqiLabel, metersToKm } from '../utils/weather';
import { MetricCard } from './MetricCard';

export function MetricsGrid({ weather, airQuality, oneCall }) {
  const aqiValue = airQuality?.list?.[0]?.main?.aqi;
  const [aqiLabel, aqiClass] = getAqiLabel(aqiValue);
  const uvIndex = oneCall?.current?.uvi;
  const hasUvIndex = Number.isFinite(uvIndex);

  const metrics = [
    {
      icon: Droplets,
      label: 'Humidity',
      value: `${weather.main.humidity}%`,
      helper: 'Moisture level',
      accent: 'text-sky-500',
    },
    {
      icon: Wind,
      label: 'Wind speed',
      value: `${Math.round(weather.wind.speed)} m/s`,
      helper: Number.isFinite(weather.wind.deg) ? `${weather.wind.deg}${String.fromCharCode(176)} direction` : 'Current flow',
      accent: 'text-teal-500',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: `${weather.main.pressure} hPa`,
      helper: 'Sea-level tendency',
      accent: 'text-violet-500',
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: metersToKm(weather.visibility),
      helper: 'Horizontal range',
      accent: 'text-indigo-500',
    },
    {
      icon: Zap,
      label: hasUvIndex ? 'UV Index' : 'UV Data Not Available',
      value: hasUvIndex ? uvIndex.toFixed(uvIndex >= 10 ? 0 : 1) : null,
      helper: hasUvIndex ? 'Solar intensity' : 'Current API plan does not provide UV information.',
      accent: 'text-amber-500',
      statusTone: hasUvIndex
        ? 'bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]'
        : 'bg-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.65)]',
    },
    {
      icon: Activity,
      label: 'Air Quality',
      value: aqiValue ?? 'N/A',
      helper: <span className={aqiClass}>{aqiLabel}</span>,
      accent: 'text-emerald-500',
    },
    {
      icon: Sunrise,
      label: 'Sunrise',
      value: formatTime(weather.sys.sunrise, weather.timezone),
      helper: 'Local solar time',
      accent: 'text-orange-500',
    },
    {
      icon: Sunset,
      label: 'Sunset',
      value: formatTime(weather.sys.sunset, weather.timezone),
      helper: 'Local solar time',
      accent: 'text-rose-500',
    },
    {
      icon: Leaf,
      label: 'Comfort',
      value: weather.main.humidity > 75 ? 'Humid' : weather.main.temp > 32 ? 'Warm' : 'Balanced',
      helper: 'Based on temp and humidity',
      accent: 'text-lime-500',
    },
  ];

  return (
    <section className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 lg:col-span-7">
      {metrics.map((metric) => (
        <MetricCard key={metric.label} {...metric} />
      ))}
    </section>
  );
}
