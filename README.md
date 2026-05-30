# Weather Dashboard

A polished React weather dashboard built with Vite, Tailwind CSS, OpenWeather APIs, and Framer Motion. The app loads Roorkee weather by default, supports city search, and presents current conditions, forecasts, air quality, and environmental metrics in a responsive glassmorphism interface.

## Project Overview

Weather Dashboard is designed as a portfolio-ready weather application with clear data ownership:

- Current conditions come from OpenWeather Current Weather API.
- Hourly and daily forecast cards come from OpenWeather 5 Day / 3 Hour Forecast API.
- Air quality comes from OpenWeather Air Pollution API.
- UV data is optional and shown only when the OpenWeather One Call 3.0 API is available for the configured key.

## Features

- Default Roorkee weather on app load without requesting geolocation permission
- Manual city search with recent searches and quick suggestions
- Current weather card with temperature, feels-like temperature, condition, icon, and local time
- Responsive hourly forecast and daily outlook cards
- Humidity, wind, pressure, visibility, air quality, sunrise, sunset, comfort, and UV status metrics
- Graceful One Call API fallback when UV data is unavailable
- Dark/light theme toggle
- Loading, empty, not-found, API key, and network error states
- Stale request protection for rapid searches
- Fully responsive dashboard layout with no horizontal page overflow

## Tech Stack

- React
- Vite
- Tailwind CSS
- Axios
- Framer Motion
- Lucide React
- OpenWeather APIs

## Installation Steps

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd Weather-App
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```bash
   VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Build for production:

   ```bash
   npm run build
   ```

6. Preview the production build locally:

   ```bash
   npm run preview
   ```

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_OPENWEATHER_API_KEY` | Yes | OpenWeather API key used by the client-side Vite app. |

For Vercel deployment, add the same variable in Project Settings under Environment Variables.

## API Information

This project uses these OpenWeather endpoints:

- Current Weather: `/data/2.5/weather`
- Forecast: `/data/2.5/forecast`
- Air Pollution: `/data/2.5/air_pollution`
- One Call 3.0: `/data/3.0/onecall`

One Call 3.0 is used only for UV Index. If the configured OpenWeather plan does not include One Call 3.0 access, the app displays a professional fallback message instead of misleading UV data.

## Screenshots

Add screenshots here after deployment or local capture:

- Desktop dashboard
- Tablet layout
- Mobile layout
- Dark and light themes

## Live Demo

Live demo URL: `Coming soon`

## Future Improvements

- Add saved favorite cities
- Add unit switching between Celsius and Fahrenheit
- Add precipitation probability to forecast cards
- Add weather alerts when One Call alerts are available
- Add screenshot assets to the README after deployment
- Add automated tests for weather mapping utilities

