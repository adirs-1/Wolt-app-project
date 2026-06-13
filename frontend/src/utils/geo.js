/**
 * @description Converts degrees to radians
 * @param {number} deg - Degrees
 * @returns {number} Radians
 */
function deg2rad(deg) {
  return deg * (Math.PI / 180);
}

/**
 * @description Calculates the distance between two geographic coordinates using the Haversine formula.
 * @param {number} lat1 - Latitude of point 1 (e.g., User)
 * @param {number} lon1 - Longitude of point 1
 * @param {number} lat2 - Latitude of point 2 (e.g., Restaurant)
 * @param {number} lon2 - Longitude of point 2
 * @returns {number} The distance in kilometers
 */
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Radius of the earth in kilometers
  const dLat = deg2rad(lat2 - lat1);  
  const dLon = deg2rad(lon2 - lon1); 
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2); 
    
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
  const distance = R * c; // Distance in km
  
  return distance;
}