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
    const query = searchParams.get('query');
    const location = searchParams.get('location');
    const radius = searchParams.get('radius');
    const type = searchParams.get('type');
    const pagetoken = searchParams.get('pagetoken');
    const language = searchParams.get('language') || 'en';
    const region = searchParams.get('region') || 'IN';

    if (!query) {
      return new Response(JSON.stringify({ error: 'query is required' }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    const params = new URLSearchParams({ key, query, language, region });
    if (location) params.set('location', location);
    if (radius) params.set('radius', radius);
    if (type) params.set('type', type);
    if (pagetoken) params.set('pagetoken', pagetoken);

    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?${params.toString()}`;
    const r = await fetch(url);
    const data = await r.json();
    
    return new Response(JSON.stringify(data), {
      status: r.ok ? 200 : r.status,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Text Search proxy failed', details: e?.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}