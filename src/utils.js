/**
 * WMO Weather interpretation codes mapped to descriptions and icon names.
 * https://open-meteo.com/en/docs
 */
const WMO_CODES = {
  0: { description: 'Clear sky', icon: 'clear', night: 'clear-night' },
  1: { description: 'Mainly clear', icon: 'clear', night: 'clear-night' },
  2: { description: 'Partly cloudy', icon: 'partly-cloudy', night: 'partly-cloudy-night' },
  3: { description: 'Overcast', icon: 'overcast', night: 'overcast' },
  45: { description: 'Foggy', icon: 'fog', night: 'fog' },
  48: { description: 'Depositing rime fog', icon: 'fog', night: 'fog' },
  51: { description: 'Light drizzle', icon: 'drizzle', night: 'drizzle' },
  53: { description: 'Moderate drizzle', icon: 'drizzle', night: 'drizzle' },
  55: { description: 'Dense drizzle', icon: 'drizzle', night: 'drizzle' },
  56: { description: 'Light freezing drizzle', icon: 'drizzle', night: 'drizzle' },
  57: { description: 'Dense freezing drizzle', icon: 'drizzle', night: 'drizzle' },
  61: { description: 'Slight rain', icon: 'rain-light', night: 'rain-light' },
  63: { description: 'Moderate rain', icon: 'rain', night: 'rain' },
  65: { description: 'Heavy rain', icon: 'rain-heavy', night: 'rain-heavy' },
  66: { description: 'Light freezing rain', icon: 'rain', night: 'rain' },
  67: { description: 'Heavy freezing rain', icon: 'rain-heavy', night: 'rain-heavy' },
  71: { description: 'Slight snow', icon: 'rain-light', night: 'rain-light' },
  73: { description: 'Moderate snow', icon: 'rain', night: 'rain' },
  75: { description: 'Heavy snow', icon: 'rain-heavy', night: 'rain-heavy' },
  77: { description: 'Snow grains', icon: 'rain-light', night: 'rain-light' },
  80: { description: 'Slight rain showers', icon: 'rain-light', night: 'rain-light' },
  81: { description: 'Moderate rain showers', icon: 'rain', night: 'rain' },
  82: { description: 'Violent rain showers', icon: 'rain-heavy', night: 'rain-heavy' },
  85: { description: 'Slight snow showers', icon: 'rain-light', night: 'rain-light' },
  86: { description: 'Heavy snow showers', icon: 'rain-heavy', night: 'rain-heavy' },
  95: { description: 'Thunderstorm', icon: 'thunderstorm', night: 'thunderstorm' },
  96: { description: 'Thunderstorm with slight hail', icon: 'thunderstorm', night: 'thunderstorm' },
  99: { description: 'Thunderstorm with heavy hail', icon: 'thunderstorm', night: 'thunderstorm' },
};

/**
 * Get weather description from WMO code.
 */
export function getWeatherDescription(code) {
  return WMO_CODES[code]?.description ?? 'Unknown';
}

/**
 * Get weather icon name from WMO code.
 */
export function getWeatherIconName(code, isDay = true) {
  const entry = WMO_CODES[code];
  if (!entry) return 'clear';
  return isDay ? entry.icon : (entry.night || entry.icon);
}

/**
 * Get weather background gradient class based on WMO code.
 */
export function getWeatherBackground(code, isDay = true) {
  if (!isDay) return 'bg-night';
  if (code === 0 || code === 1) return 'bg-clear';
  if (code === 2) return 'bg-partly-cloudy';
  if (code === 3) return 'bg-overcast';
  if (code >= 45 && code <= 48) return 'bg-fog';
  if (code >= 51 && code <= 67) return 'bg-rain';
  if (code >= 80 && code <= 82) return 'bg-rain';
  if (code >= 95) return 'bg-thunderstorm';
  return 'bg-clear';
}

/**
 * Generate animated SVG weather icon.
 */
export function getWeatherIcon(code, isDay = true, size = 80) {
  const iconName = getWeatherIconName(code, isDay);
  return generateSVGIcon(iconName, size);
}

function generateSVGIcon(name, size) {
  const s = size;
  const half = s / 2;

  const icons = {
    'clear': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon wi-sun">
        <circle cx="50" cy="50" r="20" fill="#FFB800" class="sun-core"/>
        <g class="sun-rays">
          ${[0,45,90,135,180,225,270,315].map(angle =>
            `<line x1="50" y1="15" x2="50" y2="5" stroke="#FFB800" stroke-width="3" stroke-linecap="round" transform="rotate(${angle} 50 50)"/>`
          ).join('')}
        </g>
      </svg>`,
    'clear-night': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon wi-moon">
        <path d="M55 20 A30 30 0 1 0 80 55 A22 22 0 1 1 55 20Z" fill="#E8D44D"/>
        <circle cx="70" cy="25" r="2" fill="#fff" opacity="0.6" class="star"/>
        <circle cx="85" cy="40" r="1.5" fill="#fff" opacity="0.5" class="star s2"/>
        <circle cx="78" cy="15" r="1" fill="#fff" opacity="0.4" class="star s3"/>
      </svg>`,
    'partly-cloudy': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <circle cx="35" cy="35" r="15" fill="#FFB800" class="sun-core"/>
        <g class="sun-rays">
          ${[0,60,120,180,240,300].map(angle =>
            `<line x1="35" y1="12" x2="35" y2="5" stroke="#FFB800" stroke-width="2.5" stroke-linecap="round" transform="rotate(${angle} 35 35)"/>`
          ).join('')}
        </g>
        <path d="M30 75 Q30 55 50 55 Q50 40 65 45 Q80 40 80 55 Q95 55 90 70 Q90 75 85 75 Z" fill="#e0e8f0" class="cloud-float"/>
      </svg>`,
    'partly-cloudy-night': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M30 20 A18 18 0 1 0 50 40 A14 14 0 1 1 30 20Z" fill="#E8D44D" opacity="0.8"/>
        <path d="M30 75 Q30 55 50 55 Q50 40 65 45 Q80 40 80 55 Q95 55 90 70 Q90 75 85 75 Z" fill="#b8c4d0" class="cloud-float"/>
      </svg>`,
    'overcast': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M20 72 Q20 55 38 52 Q38 38 55 42 Q68 32 78 42 Q92 40 90 56 Q98 58 92 70 Q92 72 88 72 Z" fill="#b0bec5" class="cloud-float"/>
        <path d="M10 82 Q10 68 25 65 Q28 55 42 58 Q50 50 60 55 Q72 52 72 62 Q82 62 78 74 Q78 82 72 82 Z" fill="#cfd8dc" class="cloud-float c2"/>
      </svg>`,
    'fog': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M15 50 Q15 35 35 35 Q38 22 55 28 Q68 20 75 30 Q88 28 85 42 Q92 44 88 52 Q88 55 82 55 Z" fill="#cfd8dc"/>
        <line x1="15" y1="65" x2="85" y2="65" stroke="#b0bec5" stroke-width="3" stroke-linecap="round" class="fog-line"/>
        <line x1="20" y1="73" x2="80" y2="73" stroke="#b0bec5" stroke-width="3" stroke-linecap="round" class="fog-line f2"/>
        <line x1="25" y1="81" x2="75" y2="81" stroke="#b0bec5" stroke-width="3" stroke-linecap="round" class="fog-line f3"/>
      </svg>`,
    'drizzle': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M18 55 Q18 38 38 38 Q40 24 55 28 Q68 20 76 32 Q90 30 88 45 Q95 48 90 55 Z" fill="#90a4ae"/>
        <line x1="35" y1="65" x2="32" y2="78" stroke="#64B5F6" stroke-width="2" stroke-linecap="round" class="raindrop"/>
        <line x1="50" y1="62" x2="47" y2="75" stroke="#64B5F6" stroke-width="2" stroke-linecap="round" class="raindrop r2"/>
        <line x1="65" y1="65" x2="62" y2="78" stroke="#64B5F6" stroke-width="2" stroke-linecap="round" class="raindrop r3"/>
      </svg>`,
    'rain-light': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M18 50 Q18 33 38 33 Q40 19 55 23 Q68 15 76 27 Q90 25 88 40 Q95 43 90 50 Z" fill="#78909c"/>
        <line x1="30" y1="60" x2="25" y2="78" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" class="raindrop"/>
        <line x1="45" y1="58" x2="40" y2="76" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" class="raindrop r2"/>
        <line x1="60" y1="62" x2="55" y2="80" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" class="raindrop r3"/>
        <line x1="75" y1="58" x2="70" y2="76" stroke="#42A5F5" stroke-width="2.5" stroke-linecap="round" class="raindrop r4"/>
      </svg>`,
    'rain': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M15 48 Q15 30 35 30 Q38 16 55 20 Q68 12 76 24 Q90 22 88 38 Q95 40 90 48 Z" fill="#607d8b"/>
        <line x1="25" y1="58" x2="18" y2="82" stroke="#2196F3" stroke-width="3" stroke-linecap="round" class="raindrop"/>
        <line x1="40" y1="55" x2="33" y2="79" stroke="#2196F3" stroke-width="3" stroke-linecap="round" class="raindrop r2"/>
        <line x1="55" y1="58" x2="48" y2="82" stroke="#2196F3" stroke-width="3" stroke-linecap="round" class="raindrop r3"/>
        <line x1="70" y1="55" x2="63" y2="79" stroke="#2196F3" stroke-width="3" stroke-linecap="round" class="raindrop r4"/>
        <line x1="82" y1="58" x2="75" y2="82" stroke="#2196F3" stroke-width="3" stroke-linecap="round" class="raindrop r5"/>
      </svg>`,
    'rain-heavy': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M12 45 Q12 27 32 27 Q35 13 52 17 Q65 9 73 21 Q87 19 85 35 Q92 37 87 45 Z" fill="#455a64"/>
        <line x1="22" y1="55" x2="12" y2="85" stroke="#1E88E5" stroke-width="3.5" stroke-linecap="round" class="raindrop"/>
        <line x1="35" y1="52" x2="25" y2="82" stroke="#1E88E5" stroke-width="3.5" stroke-linecap="round" class="raindrop r2"/>
        <line x1="48" y1="55" x2="38" y2="85" stroke="#1E88E5" stroke-width="3.5" stroke-linecap="round" class="raindrop r3"/>
        <line x1="61" y1="52" x2="51" y2="82" stroke="#1E88E5" stroke-width="3.5" stroke-linecap="round" class="raindrop r4"/>
        <line x1="74" y1="55" x2="64" y2="85" stroke="#1E88E5" stroke-width="3.5" stroke-linecap="round" class="raindrop r5"/>
        <line x1="85" y1="52" x2="75" y2="82" stroke="#1E88E5" stroke-width="3.5" stroke-linecap="round" class="raindrop r6"/>
      </svg>`,
    'thunderstorm': `
      <svg width="${s}" height="${s}" viewBox="0 0 100 100" class="weather-icon">
        <path d="M12 42 Q12 24 32 24 Q35 10 52 14 Q65 6 73 18 Q87 16 85 32 Q92 34 87 42 Z" fill="#37474f"/>
        <polygon points="48,48 38,68 46,68 40,88 62,60 52,60 58,48" fill="#FFD600" class="lightning"/>
        <line x1="25" y1="52" x2="18" y2="75" stroke="#1565C0" stroke-width="2.5" stroke-linecap="round" class="raindrop"/>
        <line x1="75" y1="50" x2="68" y2="73" stroke="#1565C0" stroke-width="2.5" stroke-linecap="round" class="raindrop r2"/>
        <line x1="85" y1="52" x2="78" y2="75" stroke="#1565C0" stroke-width="2.5" stroke-linecap="round" class="raindrop r3"/>
      </svg>`,
  };

  return icons[name] || icons['clear'];
}

/**
 * Format temperature with unit.
 */
export function formatTemp(temp) {
  if (temp == null) return '--';
  return `${Math.round(temp)}°`;
}

/**
 * Format time from ISO string to HH:MM format (Malaysia time).
 */
export function formatTime(isoString) {
  const d = new Date(isoString);
  return d.toLocaleTimeString('en-MY', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kuala_Lumpur',
  });
}

/**
 * Format time to just hour for hourly forecast.
 */
export function formatHour(isoString) {
  const d = new Date(isoString);
  return d.toLocaleTimeString('en-MY', {
    hour: 'numeric',
    hour12: true,
    timeZone: 'Asia/Kuala_Lumpur',
  });
}

/**
 * Format date for daily forecast.
 */
export function formatDay(dateString) {
  const d = new Date(dateString + 'T00:00:00');
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

  return d.toLocaleDateString('en-MY', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Kuala_Lumpur',
  });
}

/**
 * Get wind direction as compass bearing.
 */
export function getWindDirection(degrees) {
  if (degrees == null) return '--';
  const dirs = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  return dirs[Math.round(degrees / 22.5) % 16];
}

/**
 * AQI classification (US EPA scale).
 */
export function getAQILevel(aqi) {
  if (aqi == null) return { level: 'Unknown', color: '#9e9e9e', textColor: '#fff' };
  if (aqi <= 50) return { level: 'Good', color: '#4CAF50', textColor: '#fff' };
  if (aqi <= 100) return { level: 'Moderate', color: '#FFC107', textColor: '#333' };
  if (aqi <= 150) return { level: 'Unhealthy for Sensitive', color: '#FF9800', textColor: '#fff' };
  if (aqi <= 200) return { level: 'Unhealthy', color: '#F44336', textColor: '#fff' };
  if (aqi <= 300) return { level: 'Very Unhealthy', color: '#9C27B0', textColor: '#fff' };
  return { level: 'Hazardous', color: '#880E4F', textColor: '#fff' };
}

/**
 * UV Index classification.
 */
export function getUVLevel(uv) {
  if (uv == null) return { level: 'Unknown', color: '#9e9e9e', advice: 'No data available' };
  if (uv <= 2) return { level: 'Low', color: '#4CAF50', advice: 'No protection needed' };
  if (uv <= 5) return { level: 'Moderate', color: '#FFC107', advice: 'Wear sunscreen outdoors' };
  if (uv <= 7) return { level: 'High', color: '#FF9800', advice: 'Reduce sun exposure 10am–4pm' };
  if (uv <= 10) return { level: 'Very High', color: '#F44336', advice: 'Extra protection essential' };
  return { level: 'Extreme', color: '#9C27B0', advice: 'Avoid outdoor exposure' };
}

/**
 * Get current hour index from hourly time array.
 */
export function getCurrentHourIndex(times) {
  const now = new Date();
  const currentHour = now.toISOString().slice(0, 13);
  return times.findIndex(t => t.startsWith(currentHour));
}

/**
 * Format visibility in km.
 */
export function formatVisibility(meters) {
  if (meters == null) return '--';
  return `${(meters / 1000).toFixed(1)} km`;
}
