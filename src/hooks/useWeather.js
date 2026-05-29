import { useState, useEffect } from 'react';

// Lavasa coordinates
const LAT = 18.4088;
const LON = 73.5079;

const WMO_CODES = {
  0: { label: 'Clear sky', icon: '☀️' },
  1: { label: 'Mainly clear', icon: '🌤' },
  2: { label: 'Partly cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Foggy', icon: '🌫' },
  48: { label: 'Icy fog', icon: '🌫' },
  51: { label: 'Light drizzle', icon: '🌦' },
  61: { label: 'Light rain', icon: '🌧' },
  63: { label: 'Moderate rain', icon: '🌧' },
  65: { label: 'Heavy rain', icon: '🌧' },
  80: { label: 'Rain showers', icon: '🌦' },
  95: { label: 'Thunderstorm', icon: '⛈' },
};

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
      `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code` +
      `&daily=temperature_2m_min&timezone=Asia%2FKolkata&forecast_days=1`
    )
      .then((r) => r.json())
      .then((data) => {
        const c = data.current;
        const code = c.weather_code;
        setWeather({
          temp: Math.round(c.temperature_2m),
          low: Math.round(data.daily.temperature_2m_min[0]),
          humidity: c.relative_humidity_2m,
          wind: Math.round(c.wind_speed_10m),
          condition: WMO_CODES[code]?.label ?? 'Unknown',
          icon: WMO_CODES[code]?.icon ?? '🌡',
        });
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { weather, loading, error };
}