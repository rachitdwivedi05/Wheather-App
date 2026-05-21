# Responsive Weather App

A React weather app that uses Axios to fetch current weather from the OpenWeather API.

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` from `.env.example` and add your OpenWeather API key:

   ```bash
   VITE_OPENWEATHER_API_KEY=your_key_here
   ```

3. Start the app:

   ```bash
   npm run dev
   ```

## Features

- City search powered by OpenWeather current weather data
- Axios API calls with loading, empty input, invalid key, not found, and generic error handling
- Responsive modern card layout
- Weather icon, temperature, humidity, wind, pressure, sunrise, and sunset
