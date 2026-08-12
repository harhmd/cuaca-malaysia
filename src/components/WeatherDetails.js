import { formatTime, formatVisibility, getCurrentHourIndex } from '../utils.js';

/**
 * Render the weather details grid.
 */
export function renderWeatherDetails(container, { current, hourly, daily }) {
  if (!current || !hourly || !daily || !container) return;

  const currentHourIdx = Math.max(0, getCurrentHourIndex(hourly.time));
  const visibilityStr = formatVisibility(hourly.visibility?.[currentHourIdx]);
  const sunriseStr = formatTime(daily.sunrise?.[0]);
  const sunsetStr = formatTime(daily.sunset?.[0]);

  const details = [
    { icon: '🌅', label: 'Sunrise', value: sunriseStr },
    { icon: '🌇', label: 'Sunset', value: sunsetStr },
    { icon: '👁️', label: 'Visibility', value: visibilityStr },
    { icon: '🌡️', label: 'Feels Like', value: `${Math.round(current.apparent_temperature)}°C` },
    { icon: '💨', label: 'Wind Gusts', value: `${current.wind_gusts_10m ?? '--'} km/h` },
    { icon: '☁️', label: 'Cloud Cover', value: `${current.cloud_cover}%` },
  ];

  const cardsHtml = details
    .map(
      (d) => `
    <div class="detail-card fade-in-delay">
      <span class="detail-icon" aria-hidden="true">${d.icon}</span>
      <span class="detail-label">${d.label}</span>
      <span class="detail-value">${d.value}</span>
    </div>`
    )
    .join('');

  container.innerHTML = `
    <div class="fade-in">
      <h2 class="section-title"><span class="section-emoji" aria-hidden="true">📊</span> Weather Details</h2>
      <div class="weather-details">
        ${cardsHtml}
      </div>
    </div>
  `;
}
