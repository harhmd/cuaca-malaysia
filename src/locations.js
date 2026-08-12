/**
 * Malaysian states and federal territories with coordinates.
 * Coordinates point to the state capital or main city.
 */
export const locations = [
  // === Federal Territories ===
  { name: 'Kuala Lumpur', lat: 3.1390, lon: 101.6869, group: 'Federal Territories' },
  { name: 'Putrajaya', lat: 2.9264, lon: 101.6964, group: 'Federal Territories' },
  { name: 'Labuan', lat: 5.2831, lon: 115.2308, group: 'Federal Territories' },

  // === States ===
  { name: 'Johor', lat: 1.4927, lon: 103.7414, group: 'States', capital: 'Johor Bahru' },
  { name: 'Kedah', lat: 6.1184, lon: 100.3685, group: 'States', capital: 'Alor Setar' },
  { name: 'Kelantan', lat: 6.1254, lon: 102.2381, group: 'States', capital: 'Kota Bharu' },
  { name: 'Melaka', lat: 2.1896, lon: 102.2501, group: 'States', capital: 'Melaka City' },
  { name: 'Negeri Sembilan', lat: 2.7258, lon: 101.9424, group: 'States', capital: 'Seremban' },
  { name: 'Pahang', lat: 3.8077, lon: 103.3260, group: 'States', capital: 'Kuantan' },
  { name: 'Perak', lat: 4.5921, lon: 101.0901, group: 'States', capital: 'Ipoh' },
  { name: 'Perlis', lat: 6.4414, lon: 100.1986, group: 'States', capital: 'Kangar' },
  { name: 'Pulau Pinang', lat: 5.4164, lon: 100.3327, group: 'States', capital: 'George Town' },
  { name: 'Sabah', lat: 5.9804, lon: 116.0735, group: 'States', capital: 'Kota Kinabalu' },
  { name: 'Sarawak', lat: 1.5533, lon: 110.3592, group: 'States', capital: 'Kuching' },
  { name: 'Selangor', lat: 3.0738, lon: 101.5183, group: 'States', capital: 'Shah Alam' },
  { name: 'Terengganu', lat: 5.3117, lon: 103.1324, group: 'States', capital: 'Kuala Terengganu' },
];

export const DEFAULT_LOCATION = 'Kuala Lumpur';

/**
 * Find a location by name.
 */
export function getLocation(name) {
  return locations.find(l => l.name === name);
}

/**
 * Get locations grouped by category.
 */
export function getGroupedLocations() {
  const groups = {};
  for (const loc of locations) {
    if (!groups[loc.group]) groups[loc.group] = [];
    groups[loc.group].push(loc);
  }
  return groups;
}
