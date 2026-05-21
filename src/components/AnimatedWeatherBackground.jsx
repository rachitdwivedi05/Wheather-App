import { motion } from 'framer-motion';
import { getConditionGradient } from '../utils/weather';

export function AnimatedWeatherBackground({ condition }) {
  const particles = condition === 'snow' ? 18 : condition === 'rain' ? 22 : condition === 'thunderstorm' ? 8 : condition === 'night' ? 14 : 10;

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${getConditionGradient(condition)} transition-colors duration-700`} />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.18),transparent_34%,rgba(14,165,233,0.12)_62%,transparent),linear-gradient(35deg,transparent,rgba(99,102,241,0.16)_48%,transparent)] dark:bg-[linear-gradient(115deg,rgba(20,184,166,0.12),transparent_34%,rgba(59,130,246,0.12)_62%,transparent),linear-gradient(35deg,transparent,rgba(168,85,247,0.13)_48%,transparent)]" />
      <motion.div
        className="absolute inset-x-[-10%] top-[-12%] h-64 bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent blur-3xl dark:via-cyan-400/10"
        animate={{ x: ['-4%', '4%', '-4%'], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute inset-x-[-10%] bottom-[-14%] h-72 bg-gradient-to-r from-transparent via-violet-400/16 to-transparent blur-3xl dark:via-violet-500/10"
        animate={{ x: ['4%', '-4%', '4%'], opacity: [0.7, 0.95, 0.7] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {Array.from({ length: particles }).map((_, index) => (
        <span
          className={`weather-particle weather-particle-${condition}`}
          key={index}
          style={{
            left: `${(index * 47) % 100}%`,
            animationDelay: `${(index % 9) * 0.35}s`,
            animationDuration: `${condition === 'rain' ? 1.2 + (index % 4) * 0.16 : 5 + (index % 6) * 0.45}s`,
          }}
        />
      ))}
    </div>
  );
}
