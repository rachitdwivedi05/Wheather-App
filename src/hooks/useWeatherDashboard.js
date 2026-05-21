import { useCallback, useMemo, useState } from 'react';
import {
  getAirQuality,
  getCurrentWeather,
  getCurrentWeatherByCoords,
  getForecast,
  getOneCall,
} from '../services/weatherApi';
import { summarizeDailyForecast } from '../utils/weather';

function getFriendlyError(error, city) {
  if (error.message === 'MISSING_API_KEY') {
    return {
      title: 'API key missing',
      message: 'Add your OpenWeather API key to VITE_OPENWEATHER_API_KEY in the .env file.',
      type: 'config',
    };
  }

  const status = error.response?.status;

  if (status === 404) {
    return {
      title: 'City not found',
      message: `No weather found for "${city}". Try a nearby city or check the spelling.`,
      type: 'not-found',
    };
  }

  if (status === 401) {
    return {
      title: 'API key rejected',
      message: 'OpenWeather rejected the API key. Check VITE_OPENWEATHER_API_KEY.',
      type: 'auth',
    };
  }

  return {
    title: 'Weather is unavailable',
    message: 'The forecast service is not responding right now. Please try again shortly.',
    type: 'network',
  };
}

export function useWeatherDashboard() {
  const [city, setCity] = useState('London');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [oneCall, setOneCall] = useState(null);
  const [loading, setLoading] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [slowNetwork, setSlowNetwork] = useState(false);
  const [error, setError] = useState(null);
  const [lastRequest, setLastRequest] = useState({ type: 'city', value: 'London' });

  const hydrateWeather = useCallback(async (currentWeather) => {
    const coords = currentWeather.coord;

    const [forecastResult, airResult, oneCallResult] = await Promise.allSettled([
      getForecast(coords),
      getAirQuality(coords),
      getOneCall(coords),
    ]);

    setWeather(currentWeather);
    setForecast(forecastResult.status === 'fulfilled' ? forecastResult.value : null);
    setAirQuality(airResult.status === 'fulfilled' ? airResult.value : null);
    setOneCall(oneCallResult.status === 'fulfilled' ? oneCallResult.value : null);
    setCity(currentWeather.name);
    return currentWeather;
  }, []);

  const searchWeather = useCallback(async (targetCity = city) => {
    const query = targetCity.trim();

    if (!query) {
      setError({
        title: 'Search is empty',
        message: 'Enter a city name to load a weather dashboard.',
        type: 'empty',
      });
      setWeather(null);
      return null;
    }

    setLoading(true);
    setSlowNetwork(false);
    setError(null);
    const slowTimer = window.setTimeout(() => setSlowNetwork(true), 2800);

    try {
      const currentWeather = await getCurrentWeather(query);
      setLastRequest({ type: 'city', value: query });
      return await hydrateWeather(currentWeather);
    } catch (err) {
      setWeather(null);
      setForecast(null);
      setAirQuality(null);
      setOneCall(null);
      setError(getFriendlyError(err, query));
      return null;
    } finally {
      window.clearTimeout(slowTimer);
      setLoading(false);
      setSlowNetwork(false);
    }
  }, [city, hydrateWeather]);

  const searchByLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      setError({
        title: 'Location is unavailable',
        message: 'Your browser does not support geolocation. Search by city instead.',
        type: 'location',
      });
      return null;
    }

    setGeoLoading(true);
    setLoading(true);
    setSlowNetwork(false);
    setError(null);
    const slowTimer = window.setTimeout(() => setSlowNetwork(true), 2800);

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 9000,
          maximumAge: 300000,
        });
      });

      const coords = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      };

      const currentWeather = await getCurrentWeatherByCoords(coords);
      setLastRequest({ type: 'coords', value: coords });
      return await hydrateWeather(currentWeather);
    } catch (err) {
      setWeather(null);
      setForecast(null);
      setAirQuality(null);
      setOneCall(null);
      setError({
        title: err.code === 1 ? 'Location permission denied' : 'Location failed',
        message: err.code === 1
          ? 'Allow location access or search for a city manually.'
          : 'We could not detect your position. Search by city or try again.',
        type: 'location',
      });
      return null;
    } finally {
      window.clearTimeout(slowTimer);
      setGeoLoading(false);
      setLoading(false);
      setSlowNetwork(false);
    }
  }, [hydrateWeather]);

  const retryLastSearch = useCallback(() => {
    if (lastRequest.type === 'coords') return searchByLocation();
    return searchWeather(lastRequest.value);
  }, [lastRequest, searchByLocation, searchWeather]);

  const hourlyForecast = useMemo(() => {
    if (oneCall?.hourly?.length) {
      return oneCall.hourly.slice(0, 12).map((item) => ({
        dt: item.dt,
        temp: item.temp,
        icon: item.weather?.[0]?.icon,
        description: item.weather?.[0]?.description,
        pop: item.pop,
      }));
    }

    return forecast?.list?.slice(0, 12).map((item) => ({
      dt: item.dt,
      temp: item.main.temp,
      icon: item.weather?.[0]?.icon,
      description: item.weather?.[0]?.description,
      pop: item.pop,
    })) ?? [];
  }, [forecast, oneCall]);

  const dailyForecast = useMemo(() => {
    if (oneCall?.daily?.length) {
      return oneCall.daily.slice(0, 7).map((item) => ({
        dt: item.dt,
        min: item.temp.min,
        max: item.temp.max,
        humidity: item.humidity,
        icon: item.weather?.[0]?.icon,
        description: item.weather?.[0]?.description,
      }));
    }

    return summarizeDailyForecast(forecast, weather?.timezone ?? 0);
  }, [forecast, oneCall, weather?.timezone]);

  return {
    airQuality,
    city,
    dailyForecast,
    error,
    forecast,
    geoLoading,
    hourlyForecast,
    loading,
    oneCall,
    retryLastSearch,
    searchWeather,
    searchByLocation,
    setCity,
    slowNetwork,
    weather,
  };
}
