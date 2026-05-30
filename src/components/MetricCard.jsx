import { motion } from 'framer-motion';

export function MetricCard({
  icon: Icon,
  label,
  value,
  helper,
  accent = 'text-cyan-500',
  statusTone = 'bg-emerald-400 shadow-[0_0_18px_rgba(52,211,153,0.8)]',
}) {
  const hasValue = value !== null && value !== undefined;

  return (
    <motion.article
      aria-label={label}
      className="group flex min-h-36 min-w-0 flex-col rounded-[1.75rem] border border-white/55 bg-white/65 p-5 shadow-xl shadow-slate-900/5 backdrop-blur-2xl transition-colors dark:border-white/10 dark:bg-slate-950/45"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-lg shadow-slate-900/5 dark:bg-white/10 ${accent}`}>
          <Icon size={22} aria-hidden="true" />
        </div>
        <span className={`h-2 w-2 rounded-full ${statusTone}`} />
      </div>
      <p className="text-sm font-bold leading-5 text-slate-500 dark:text-slate-400">{label}</p>
      {hasValue && <p className="mt-1 break-words text-2xl font-black leading-tight text-slate-950 dark:text-white">{value}</p>}
      {helper && <p className={`${hasValue ? 'mt-2' : 'mt-1'} text-sm font-medium leading-5 text-slate-500 dark:text-slate-400`}>{helper}</p>}
    </motion.article>
  );
}
