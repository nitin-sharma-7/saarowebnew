// Central list of supported cities across the app
export const SUPPORTED_CITIES = [
  "Delhi",
  "Gurgaon",
  "Noida",
  "Mumbai",
  "Chennai",
  "Kolkata",
  "Pune",
  "Ahmedabad",
  "Jaipur",
  "Chandigarh",
  "Lucknow",
  "Nagpur",
  "Surat",

  "Patna",
  "Ranchi",
  "Raipur",
  "Ludhiana",
  "Amritsar",
  "Dehradun",
  "Jammu",
  "Udaipur",
  "Jodhpur",
  "Rajkot",
];

export function normalizeCity(city) {
  return (city || "").toString().trim().toLowerCase();
}

export function isSupportedCity(city) {
  const set = new Set(SUPPORTED_CITIES.map(normalizeCity));
  return set.has(normalizeCity(city));
}

export function getSupportedCityMatch(city) {
  const normalized = normalizeCity(city);
  const found = SUPPORTED_CITIES.find((c) => normalizeCity(c) === normalized);
  return found || null;
}
