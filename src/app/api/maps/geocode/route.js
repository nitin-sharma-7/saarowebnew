export async function GET(request) {
  const key = process.env.GOOGLE_MAPS_API || process.env.GOOGLE_MAPS_API_KEY;
  if (!key) {
    return new Response(JSON.stringify({ error: 'GOOGLE_MAPS_API key missing on server' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  try {
    const { searchParams } = new URL(request.url);
    const address = searchParams.get('address');
    const latlng = searchParams.get('latlng');
    const bounds = searchParams.get('bounds');
    const region = searchParams.get('region') || 'IN';
    const language = searchParams.get('language') || 'en';

    if (!address && !latlng) {
      return new Response(JSON.stringify({ error: 'address or latlng is required' }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    const params = new URLSearchParams({ key, region, language });
    if (address) params.set('address', address);
    if (latlng) params.set('latlng', latlng);
    if (bounds) params.set('bounds', bounds);

    const url = `https://maps.googleapis.com/maps/api/geocode/json?${params.toString()}`;
    const r = await fetch(url);
    const data = await r.json();
    
    return new Response(JSON.stringify(data), {
      status: r.ok ? 200 : r.status,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Geocode proxy failed', details: e?.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}