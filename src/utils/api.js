const WEATHER_BASE = 'https://api.open-meteo.com/v1/forecast';
const AQI_BASE = 'https://air-quality-api.open-meteo.com/v1/air-quality';
const GEO_BASE = 'https://geocoding-api.open-meteo.com/v1/search';

export async function geocodeCity(name) {
  const res = await fetch(`${GEO_BASE}?name=${encodeURIComponent(name)}&count=5&language=en&format=json`);
  const data = await res.json();
  return data.results || [];
}

export async function reverseGeocode(lat, lon) {
  const res = await fetch(`${GEO_BASE}?name=&latitude=${lat}&longitude=${lon}&count=1&language=en&format=json`);
  const data = await res.json();
  if (data.results && data.results.length > 0) return data.results[0];
  return { name: 'Current Location', country: '' };
}

export async function fetchWeatherByCoords(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature',
      'weather_code', 'wind_speed_10m', 'wind_direction_10m', 'wind_gusts_10m',
      'pressure_msl', 'uv_index', 'precipitation', 'is_day'
    ].join(','),
    hourly: [
      'temperature_2m', 'weather_code', 'precipitation_probability',
      'wind_speed_10m', 'uv_index', 'is_day'
    ].join(','),
    daily: [
      'weather_code', 'temperature_2m_max', 'temperature_2m_min',
      'sunrise', 'sunset', 'precipitation_sum', 'precipitation_probability_max',
      'wind_speed_10m_max', 'wind_gusts_10m_max', 'uv_index_max'
    ].join(','),
    timezone: 'auto',
    forecast_days: 7,
  });

  const res = await fetch(`${WEATHER_BASE}?${params}`);
  if (!res.ok) throw new Error('Failed to fetch weather');
  return res.json();
}

export async function fetchAirQuality(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: 'european_aqi,pm10,pm2_5,nitrogen_dioxide,ozone',
  });

  try {
    const res = await fetch(`${AQI_BASE}?${params}`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}
