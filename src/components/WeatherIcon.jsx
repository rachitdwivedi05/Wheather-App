import { motion } from 'framer-motion';
import { getWeatherIcon } from '../utils/weather';

export function WeatherIcon({ icon, description, className = '' }) {
  if (!icon) return null;

  return (
    <motion.img
      src={getWeatherIcon(icon)}
      alt={description}
      className={className}
      loading="lazy"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}
