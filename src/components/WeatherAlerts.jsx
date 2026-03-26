import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';

export default function WeatherAlerts() {
  const { weather } = useWeather();
  if (!weather) return null;

  const alerts = [];
  const c = weather.current;
  const d = weather.daily;

  if (c.weather_code >= 95) alerts.push({ type: 'danger', icon: '⚡', text: 'Thunderstorm alert in your area' });
  if (d.precipitation_probability_max[0] > 80) alerts.push({ type: 'warning', icon: '🌧️', text: `Heavy rain expected (${d.precipitation_probability_max[0]}% chance)` });
  if (d.uv_index_max[0] > 8) alerts.push({ type: 'warning', icon: '☀️', text: `Extreme UV index today (${d.uv_index_max[0]})` });
  if (d.temperature_2m_max[0] > 40) alerts.push({ type: 'danger', icon: '🔥', text: 'Extreme heat warning' });
  if (d.wind_speed_10m_max[0] > 50) alerts.push({ type: 'warning', icon: '💨', text: `Strong winds expected (${d.wind_speed_10m_max[0]} km/h)` });
  if (c.weather_code >= 71 && c.weather_code <= 77) alerts.push({ type: 'info', icon: '❄️', text: 'Snowfall in progress' });

  if (alerts.length === 0) return null;

  return (
    <div className="alerts-container animate-in">
      {alerts.map((a, i) => (
        <div key={i} className={`alert-banner alert-${a.type}`}>
          <span className="alert-icon">{a.icon}</span>
          <span className="alert-text">{a.text}</span>
        </div>
      ))}
    </div>
  );
}
