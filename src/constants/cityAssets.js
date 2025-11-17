// City-specific assets and helpers for dynamic pages
export const CITY_ASSETS = {
  jaipur: {
    name: 'Jaipur',
    hero: '/banners/cities/jaipur-hero.jpg',
  },
  mumbai: {
    name: 'Mumbai',
    // Fallback to generic hero until specific asset is added
    hero: '/banners/hero-1.png',
  },
  bangalore: {
    name: 'Bangalore',
    // Fallback to generic hero until specific asset is added
    hero: '/banners/hero-1.png',
  },
  delhi: {
    name: 'Delhi',
    // Fallback to generic hero until specific asset is added
    hero: '/banners/hero-1.png',
  },
  kolkata: {
    name: 'Kolkata',
    // Fallback to generic hero until specific asset is added
    hero: '/banners/hero-1.png',
  },
};

export function normalizeCitySlug(city) {
  return (city || '').toString().trim().toLowerCase();
}

export function getCityAsset(city) {
  const key = normalizeCitySlug(city);
  return CITY_ASSETS[key] || { name: city || 'Your City', hero: '/banners/hero-1.png' };
}
