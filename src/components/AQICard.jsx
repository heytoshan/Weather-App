import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getAQIStatus } from '../utils/helpers.js';

export default function AQICard() {
  const { aqi } = useWeather();
  if (!aqi?.current) return null;
  const value = aqi.current.european_aqi;
  const status = getAQIStatus(value);
  const percent = Math.min(100, (value / 120) * 100);

  return (
    <div className="section-card glass-card animate-in" style={{ animationDelay: '0.35s' }}>
      <h3 className="section-title">🌬️ Air Quality</h3>
      <div className="aqi-content">
        <div className="aqi-main">
          <span className="aqi-value" style={{ color: status.color }}>{value}</span>
          <span className="aqi-emoji">{status.emoji}</span>
        </div>
        <span className="aqi-status" style={{ color: status.color }}>{status.text}</span>
        <div className="aqi-bar-track">
          <div className="aqi-bar-fill" style={{ width: `${percent}%`, background: `linear-gradient(90deg, #22c55e, ${status.color})` }} />
        </div>
        <div className="aqi-details">
          {aqi.current.pm2_5 != null && <span>PM2.5: {Math.round(aqi.current.pm2_5)}</span>}
          {aqi.current.pm10 != null && <span>PM10: {Math.round(aqi.current.pm10)}</span>}
          {aqi.current.ozone != null && <span>O₃: {Math.round(aqi.current.ozone)}</span>}
          {aqi.current.nitrogen_dioxide != null && <span>NO₂: {Math.round(aqi.current.nitrogen_dioxide)}</span>}
        </div>
      </div>
    </div>
  );
}
