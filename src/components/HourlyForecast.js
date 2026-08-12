import { getWeatherIcon, formatTemp, formatHour, getCurrentHourIndex } from '../utils.js';

/**
 * Render the hourly forecast horizontal scroll strip.
 */
export function renderHourlyForecast(container, hourlyData) {
  if (!hourlyData || !container) return;

  const startIndex = Math.max(0, getCurrentHourIndex(hourlyData.time));
  const next24Hours = [];

  for (let i = startIndex; i < startIndex + 24 && i < hourlyData.time.length; i++) {
    next24Hours.push({
      time: hourlyData.time[i],
      temp: hourlyData.temperature_2m[i],
      weatherCode: hourlyData.weather_code[i],
      isDay: hourlyData.is_day[i] === 1,
      precipProb: hourlyData.precipitation_probability[i],
    });
  }

  const cardsHtml = next24Hours
    .map((hour, index) => {
      const isCurrent = index === 0;
      const icon = getWeatherIcon(hour.weatherCode, hour.isDay, 36);
      const temp = formatTemp(hour.temp);
      const timeStr = isCurrent ? 'Now' : formatHour(hour.time);
      const precipText =
        hour.precipProb > 0
          ? `<div class="hour-precip">💧 ${hour.precipProb}%</div>`
          : '';

      return `
      <div class="hour-card ${isCurrent ? 'hour-card--active' : ''} fade-in-delay">
        <span class="hour-time">${timeStr}</span>
        <div class="hour-icon">${icon}</div>
        <span class="hour-temp">${temp}</span>
        ${precipText}
      </div>`;
    })
    .join('');

  container.innerHTML = `
    <div class="card hourly-forecast fade-in">
      <h2 class="section-title"><span class="section-emoji" aria-hidden="true">⏱️</span> Hourly Forecast</h2>
      <div class="hourly-scroll">
        ${cardsHtml}
      </div>
    </div>
  `;
}
