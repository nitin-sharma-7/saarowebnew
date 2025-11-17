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
    const input = searchParams.get('input') || '';
    const location = searchParams.get('location');
    const radius = searchParams.get('radius');
    const language = searchParams.get('language') || 'en';
    const region = searchParams.get('region') || 'IN';
    const sessiontoken = searchParams.get('sessiontoken');
    const components = searchParams.get('components') || 'country:in';

    const params = new URLSearchParams({ input, key, language, region, components });
    if (location) params.set('location', location);
    if (radius) params.set('radius', radius);
    if (sessiontoken) params.set('sessiontoken', sessiontoken);

    const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?${params.toString()}`;
    const r = await fetch(url);
    const data = await r.json();
    
    return new Response(JSON.stringify(data), {
      status: r.ok ? 200 : r.status,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Autocomplete proxy failed', details: e?.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}