export const formatTime = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
};

export const formatDay = (isoString, index) => {
  if (index === 0) return 'Today';
  if (index === 1) return 'Tomorrow';
  return new Date(isoString).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
};

export const formatShortDay = (isoString, index) => {
  if (index === 0) return 'Today';
  return new Date(isoString).toLocaleDateString('en-US', { weekday: 'short' });
};

export const getWindDirection = (degrees) => {
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(degrees / 22.5) % 16];
};

export const getUVLabel = (uv) => {
  if (uv <= 2) return { text: 'Low', color: '#22c55e' };
  if (uv <= 5) return { text: 'Moderate', color: '#eab308' };
  if (uv <= 7) return { text: 'High', color: '#f97316' };
  if (uv <= 10) return { text: 'Very High', color: '#ef4444' };
  return { text: 'Extreme', color: '#a855f7' };
};

export const getAQIStatus = (aqi) => {
  if (aqi <= 20) return { text: 'Good', color: '#22c55e', emoji: '😊' };
  if (aqi <= 40) return { text: 'Fair', color: '#84cc16', emoji: '🙂' };
  if (aqi <= 60) return { text: 'Moderate', color: '#eab308', emoji: '😐' };
  if (aqi <= 80) return { text: 'Poor', color: '#f97316', emoji: '😷' };
  if (aqi <= 100) return { text: 'Very Poor', color: '#ef4444', emoji: '🤢' };
  return { text: 'Hazardous', color: '#a855f7', emoji: '☠️' };
};

export const getDaylightProgress = (sunrise, sunset, timezone) => {
  const now = new Date();
  const sunriseTime = new Date(sunrise);
  const sunsetTime = new Date(sunset);
  const total = sunsetTime - sunriseTime;
  const elapsed = now - sunriseTime;
  return Math.max(0, Math.min(1, elapsed / total));
};

export const getSuggestions = (weather) => {
  const tips = [];
  if (!weather) return tips;

  const { precipitation_probability, weather_code, uv_index, wind_speed, temperature } = weather;

  if (precipitation_probability > 50) tips.push({ icon: '☂️', text: 'Carry an umbrella today' });
  if (precipitation_probability > 80) tips.push({ icon: '🌧️', text: 'Heavy rain expected — stay indoors if possible' });
  if (uv_index > 6) tips.push({ icon: '🧴', text: 'Apply sunscreen — UV index is high' });
  if (uv_index <= 3 && weather_code <= 2 && temperature > 15 && temperature < 32)
    tips.push({ icon: '🏃', text: 'Great weather for outdoor activities!' });
  if (wind_speed > 40) tips.push({ icon: '💨', text: 'Very windy — secure loose objects' });
  if (temperature < 5) tips.push({ icon: '🧥', text: 'Bundle up — it\'s freezing outside' });
  if (temperature > 35) tips.push({ icon: '🥵', text: 'Stay hydrated — extreme heat' });
  if (weather_code >= 95) tips.push({ icon: '⚡', text: 'Thunderstorm alert — stay indoors' });
  if (weather_code >= 71 && weather_code <= 77) tips.push({ icon: '❄️', text: 'Snowfall expected — drive carefully' });

  if (tips.length === 0) tips.push({ icon: '✨', text: 'Enjoy your day!' });
  return tips;
};

export const getRecentSearches = () => {
  try {
    return JSON.parse(localStorage.getItem('recentSearches') || '[]');
  } catch { return []; }
};

export const addRecentSearch = (city) => {
  const recent = getRecentSearches().filter(c => c.toLowerCase() !== city.toLowerCase());
  recent.unshift(city);
  localStorage.setItem('recentSearches', JSON.stringify(recent.slice(0, 8)));
};

export const getSavedCities = () => {
  try {
    return JSON.parse(localStorage.getItem('savedCities') || '[]');
  } catch { return []; }
};

export const saveCityToStorage = (city) => {
  const saved = getSavedCities().filter(c => c.name !== city.name);
  saved.push(city);
  localStorage.setItem('savedCities', JSON.stringify(saved.slice(0, 10)));
};

export const removeCityFromStorage = (cityName) => {
  const saved = getSavedCities().filter(c => c.name !== cityName);
  localStorage.setItem('savedCities', JSON.stringify(saved));
};
