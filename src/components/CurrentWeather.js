import { getWeatherIcon, getWeatherDescription, formatTemp, getWindDirection } from '../utils.js';

/**
 * Render the current weather hero section.
 */
export function renderCurrentWeather(container, currentData, locationName) {
  if (!currentData || !container) return;

  const isDay = currentData.is_day === 1;
  const icon = getWeatherIcon(currentData.weather_code, isDay, 120);
  const desc = getWeatherDescription(currentData.weather_code);
  const temp = formatTemp(currentData.temperature_2m);
  const feelsLike = formatTemp(currentData.apparent_temperature);
  const windDir = getWindDirection(currentData.wind_direction_10m);

  container.innerHTML = `
    <div class="current-weather card fade-in">
      <div class="current-hero">
        <p class="current-location">${locationName || 'Unknown Location'}</p>
        <div class="current-icon">${icon}</div>
        <div class="current-temp">${temp}</div>
        <p class="current-desc">${desc}</p>
        <p class="current-feels-like">Feels like ${feelsLike}</p>
      </div>
      <div class="current-stats">
        <div class="stat-item">
          <span class="stat-icon" aria-hidden="true">💧</span>
          <span class="stat-value">${currentData.relative_humidity_2m}%</span>
          <span class="stat-label">Humidity</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon" aria-hidden="true">🌬️</span>
          <span class="stat-value">${currentData.wind_speed_10m} km/h</span>
          <span class="stat-label">Wind ${windDir}</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon" aria-hidden="true">🌡️</span>
          <span class="stat-value">${Math.round(currentData.surface_pressure)} hPa</span>
          <span class="stat-label">Pressure</span>
        </div>
        <div class="stat-item">
          <span class="stat-icon" aria-hidden="true">☁️</span>
          <span class="stat-value">${currentData.cloud_cover}%</span>
          <span class="stat-label">Cloud Cover</span>
        </div>
      </div>
    </div>
  `;
}
