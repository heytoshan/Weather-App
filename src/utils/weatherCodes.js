export const WEATHER_CODES = {
  0: { label: 'Clear Sky', bg: 'sunny' },
  1: { label: 'Mainly Clear', bg: 'sunny' },
  2: { label: 'Partly Cloudy', bg: 'cloudy' },
  3: { label: 'Overcast', bg: 'cloudy' },
  45: { label: 'Fog', bg: 'cloudy' },
  48: { label: 'Rime Fog', bg: 'cloudy' },
  51: { label: 'Light Drizzle', bg: 'rainy' },
  53: { label: 'Drizzle', bg: 'rainy' },
  55: { label: 'Dense Drizzle', bg: 'rainy' },
  56: { label: 'Freezing Drizzle', bg: 'rainy' },
  57: { label: 'Dense Freezing Drizzle', bg: 'rainy' },
  61: { label: 'Slight Rain', bg: 'rainy' },
  63: { label: 'Rain', bg: 'rainy' },
  65: { label: 'Heavy Rain', bg: 'rainy' },
  66: { label: 'Freezing Rain', bg: 'rainy' },
  67: { label: 'Heavy Freezing Rain', bg: 'rainy' },
  71: { label: 'Slight Snow', bg: 'snowy' },
  73: { label: 'Snow', bg: 'snowy' },
  75: { label: 'Heavy Snow', bg: 'snowy' },
  77: { label: 'Snow Grains', bg: 'snowy' },
  80: { label: 'Rain Showers', bg: 'rainy' },
  81: { label: 'Moderate Showers', bg: 'rainy' },
  82: { label: 'Violent Showers', bg: 'stormy' },
  85: { label: 'Snow Showers', bg: 'snowy' },
  86: { label: 'Heavy Snow Showers', bg: 'snowy' },
  95: { label: 'Thunderstorm', bg: 'stormy' },
  96: { label: 'Thunderstorm + Hail', bg: 'stormy' },
  99: { label: 'Thunderstorm + Heavy Hail', bg: 'stormy' },
};

export const getWeatherInfo = (code) => WEATHER_CODES[code] || { label: 'Unknown', bg: 'cloudy' };

export const getWeatherEmoji = (code) => {
  if (code === 0 || code === 1) return '☀️';
  if (code === 2) return '⛅';
  if (code === 3) return '☁️';
  if (code >= 45 && code <= 48) return '🌫️';
  if (code >= 51 && code <= 67) return '🌧️';
  if (code >= 71 && code <= 77) return '❄️';
  if (code >= 80 && code <= 82) return '🌦️';
  if (code >= 85 && code <= 86) return '🌨️';
  if (code >= 95) return '⛈️';
  return '☁️';
};
