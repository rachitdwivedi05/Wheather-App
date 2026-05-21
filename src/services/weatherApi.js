import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const ONE_CALL_URL = 'https://api.openweathermap.org/data/3.0/onecall';
const REQUEST_TIMEOUT = 6000;

function assertApiKey() {
  if (!API_KEY) {
    throw new Error('MISSING_API_KEY');
  }
}

export async function getCurrentWeather(city) {
  assertApiKey();

  const { data } = await axios.get(`${BASE_URL}/weather`, {
    params: {
      q: city,
      appid: API_KEY,
      units: 'metric',
    },
    timeout: REQUEST_TIMEOUT,
  });

  return data;
}

export async function getCurrentWeatherByCoords({ lat, lon }) {
  assertApiKey();

  const { data } = await axios.get(`${BASE_URL}/weather`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
    timeout: REQUEST_TIMEOUT,
  });

  return data;
}

export async function getForecast({ lat, lon }) {
  assertApiKey();

  const { data } = await axios.get(`${BASE_URL}/forecast`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
    },
    timeout: REQUEST_TIMEOUT,
  });

  return data;
}

export async function getAirQuality({ lat, lon }) {
  assertApiKey();

  const { data } = await axios.get(`${BASE_URL}/air_pollution`, {
    params: {
      lat,
      lon,
      appid: API_KEY,
    },
    timeout: REQUEST_TIMEOUT,
  });

  return data;
}

export async function getOneCall({ lat, lon }) {
  assertApiKey();

  const { data } = await axios.get(ONE_CALL_URL, {
    params: {
      lat,
      lon,
      appid: API_KEY,
      units: 'metric',
      exclude: 'minutely,alerts',
    },
    timeout: REQUEST_TIMEOUT,
  });

  return data;
}
