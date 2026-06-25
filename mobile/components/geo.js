// Haversine formula to get distance in km between two lat/lng points
// same logic as frontend/src/utils/geo.js but as a plain js module for mobile

function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // earth radius in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) *
      Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// Known city centers derived from the app's seed data
const KNOWN_CITIES = [
  { name: 'Tel Aviv',       lat: 32.0853, lng: 34.7818 },
  { name: 'Haifa',          lat: 32.8191, lng: 34.9983 },
  { name: 'Jerusalem',      lat: 31.7683, lng: 35.2137 },
  { name: 'Holon',          lat: 32.0104, lng: 34.7758 },
  { name: 'Rishon LeZion',  lat: 31.9616, lng: 34.8021 },
  { name: 'Herzliya',       lat: 32.1663, lng: 34.8432 },
  { name: 'Beer Sheva',     lat: 31.2530, lng: 34.8878 },
];

const CITY_RADIUS_KM = 5;

// Returns the city name if coordinates are within CITY_RADIUS_KM of a known city,
// otherwise returns null (caller should fall back to showing raw coordinates).
export function resolveCity(lat, lng) {
  let closest = null;
  let minDist = Infinity;
  for (const city of KNOWN_CITIES) {
    const d = calculateDistance(lat, lng, city.lat, city.lng);
    if (d < minDist) {
      minDist = d;
      closest = city;
    }
  }
  return closest && minDist <= CITY_RADIUS_KM ? closest.name : null;
}

// Human-readable location label: city name or "lat, lng"
export function formatLocation(lat, lng) {
  const city = resolveCity(lat, lng);
  if (city) return city;
  return `${lat.toFixed(2)}, ${lng.toFixed(2)}`;
}
