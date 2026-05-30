export function formatTemperature(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return '--';
  return `${Math.round(value)}${String.fromCharCode(176)}`;
}

export function formatTime(unixSeconds, timezoneOffset = 0) {
  if (!unixSeconds) return '--';

  return new Intl.DateTimeFormat('en', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  }).format(new Date((unixSeconds + timezoneOffset) * 1000));
}

export function formatDateTime(unixSeconds, timezoneOffset = 0) {
  if (!unixSeconds) return '--';

  return new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'UTC',
  }).format(new Date((unixSeconds + timezoneOffset) * 1000));
}

export function formatDay(unixSeconds, timezoneOffset = 0) {
  return new Intl.DateTimeFormat('en', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date((unixSeconds + timezoneOffset) * 1000));
}

export function getWeatherIcon(icon) {
  return icon ? `https://openweathermap.org/img/wn/${icon}@4x.png` : '';
}

export function getConditionKey(weather) {
  const icon = weather?.weather?.[0]?.icon;
  const weatherId = weather?.weather?.[0]?.id;

  if (weatherId >= 200 && weatherId < 300) return 'thunderstorm';
  if (weatherId >= 300 && weatherId < 600) return 'rain';
  if (weatherId >= 600 && weatherId < 700) return 'snow';
  if (weatherId >= 700 && weatherId < 800) return 'mist';
  if (weatherId === 800) return icon?.endsWith('n') ? 'night' : 'clear';
  if (weatherId > 800 && weatherId < 900) return 'clouds';

  const condition = weather?.weather?.[0]?.main?.toLowerCase() ?? '';

  if (condition.includes('thunder')) return 'thunderstorm';
  if (condition.includes('rain') || condition.includes('drizzle')) return 'rain';
  if (condition.includes('snow')) return 'snow';
  if (condition.includes('cloud')) return 'clouds';
  if (condition.includes('mist') || condition.includes('fog') || condition.includes('haze') || condition.includes('smoke') || condition.includes('dust') || condition.includes('sand') || condition.includes('ash') || condition.includes('squall') || condition.includes('tornado')) return 'mist';
  return 'clear';
}

export function getConditionGradient(condition) {
  const gradients = {
    clear: 'from-amber-300/35 via-sky-400/20 to-cyan-500/20',
    clouds: 'from-slate-300/35 via-sky-300/20 to-indigo-400/20',
    rain: 'from-cyan-400/30 via-blue-500/20 to-slate-900/25',
    snow: 'from-white/50 via-cyan-200/20 to-blue-300/20',
    thunderstorm: 'from-violet-500/35 via-slate-900/30 to-cyan-400/20',
    mist: 'from-slate-200/35 via-cyan-200/15 to-slate-700/20',
    night: 'from-slate-950 via-indigo-950/50 to-cyan-950/30',
  };

  return gradients[condition] ?? gradients.clear;
}

export function getAqiLabel(value) {
  const labels = {
    1: ['Good', 'text-emerald-500'],
    2: ['Fair', 'text-lime-500'],
    3: ['Moderate', 'text-amber-500'],
    4: ['Poor', 'text-orange-500'],
    5: ['Very poor', 'text-rose-500'],
  };

  return labels[value] ?? ['Unavailable', 'text-slate-400'];
}

export function metersToKm(value) {
  if (!value && value !== 0) return '--';
  return `${(value / 1000).toFixed(value >= 10000 ? 0 : 1)} km`;
}

export function getWeatherCardGradient(condition) {
  const gradients = {
    clear: 'from-sky-500/85 via-cyan-700/80 to-slate-950',
    clouds: 'from-slate-500/80 via-sky-800/80 to-slate-950',
    rain: 'from-cyan-800/85 via-blue-950/80 to-slate-950',
    snow: 'from-cyan-100/75 via-sky-600/70 to-slate-950',
    thunderstorm: 'from-violet-900/90 via-slate-950/80 to-cyan-950',
    mist: 'from-slate-400/75 via-slate-700/80 to-slate-950',
    night: 'from-slate-950 via-indigo-950/90 to-cyan-950/75',
  };

  return gradients[condition] ?? gradients.clear;
}

export function summarizeDailyForecast(forecast, timezoneOffset = 0) {
  if (!forecast?.list?.length) return [];

  const byDate = new Map();

  forecast.list.forEach((item) => {
    const localDate = new Date((item.dt + timezoneOffset) * 1000);
    const dateKey = localDate.toISOString().slice(0, 10);
    const localHour = localDate.getUTCHours();
    const entry = byDate.get(dateKey) ?? {
      dt: item.dt,
      lows: [],
      highs: [],
      humidity: [],
      icons: [],
      descriptions: [],
      bestIcon: item.weather?.[0]?.icon,
      bestDescription: item.weather?.[0]?.description,
      closestToNoon: 24,
    };

    entry.lows.push(item.main.temp_min ?? item.main.temp);
    entry.highs.push(item.main.temp_max ?? item.main.temp);
    entry.humidity.push(item.main.humidity);
    entry.icons.push(item.weather?.[0]?.icon);
    entry.descriptions.push(item.weather?.[0]?.description);

    const distanceToNoon = Math.abs(localHour - 12);
    if (distanceToNoon < entry.closestToNoon) {
      entry.closestToNoon = distanceToNoon;
      entry.dt = item.dt;
      entry.bestIcon = item.weather?.[0]?.icon;
      entry.bestDescription = item.weather?.[0]?.description;
    }

    byDate.set(dateKey, entry);
  });

  return Array.from(byDate.values()).slice(0, 7).map((day) => ({
    dt: day.dt,
    min: Math.min(...day.lows),
    max: Math.max(...day.highs),
    humidity: Math.round(day.humidity.reduce((sum, value) => sum + value, 0) / day.humidity.length),
    icon: day.bestIcon,
    description: day.bestDescription,
  }));
}
