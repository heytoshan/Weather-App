import React from 'react';
import { useWeather } from '../context/WeatherContext.jsx';
import { getWeatherEmoji } from '../utils/weatherCodes.js';
import { formatDay } from '../utils/helpers.js';

export default function DailyForecast() {
  const { weather, expandedDay, setExpandedDay } = useWeather();
  if (!weather) return null;
  const daily = weather.daily;

  const handleExpand = (idx) => {
    setExpandedDay(expandedDay === idx ? null : idx);
  };

  return (
    <div className="section-card glass-card animate-in" style={{ animationDelay: '0.2s' }}>
      <h3 className="section-title">📅 7-Day Forecast</h3>
      <div className="daily-list">
        {daily.time.map((t, i) => {
          const isExpanded = expandedDay === i;
          return (
            <div key={t}>
              <button className="daily-row" onClick={() => handleExpand(i)}>
                <span className="daily-day">{formatDay(t, i)}</span>
                <span className="daily-emoji">{getWeatherEmoji(daily.weather_code[i])}</span>
                <div className="daily-temp-bar">
                  <span className="daily-low">{Math.round(daily.temperature_2m_min[i])}°</span>
                  <div className="temp-bar-track">
                    <div className="temp-bar-fill" style={{
                      left: `${((daily.temperature_2m_min[i] - Math.min(...daily.temperature_2m_min)) / (Math.max(...daily.temperature_2m_max) - Math.min(...daily.temperature_2m_min))) * 100}%`,
                      width: `${((daily.temperature_2m_max[i] - daily.temperature_2m_min[i]) / (Math.max(...daily.temperature_2m_max) - Math.min(...daily.temperature_2m_min))) * 100}%`,
                    }} />
                  </div>
                  <span className="daily-high">{Math.round(daily.temperature_2m_max[i])}°</span>
                </div>
                <span className="daily-precip">💧{daily.precipitation_probability_max[i] || 0}%</span>
                <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>▾</span>
              </button>
              {isExpanded && (
                <div className="daily-expanded">
                  <div className="daily-detail-row">
                    <span>🌅 Sunrise: {new Date(daily.sunrise[i]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}</span>
                    <span>🌇 Sunset: {new Date(daily.sunset[i]).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}</span>
                  </div>
                  <div className="daily-detail-row">
                    <span>💨 Wind: {daily.wind_speed_10m_max[i]} km/h</span>
                    <span>🌧️ Precip: {daily.precipitation_sum[i]} mm</span>
                    <span>☀️ UV: {daily.uv_index_max[i]}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
