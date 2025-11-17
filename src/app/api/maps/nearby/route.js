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
    const location = searchParams.get('location');
    const radius = searchParams.get('radius');
    const rankby = searchParams.get('rankby');
    const keyword = searchParams.get('keyword');
    const type = searchParams.get('type');
    const pagetoken = searchParams.get('pagetoken');
    const language = searchParams.get('language') || 'en';
    const region = searchParams.get('region') || 'IN';
    const opennow = searchParams.get('opennow');
    const minprice = searchParams.get('minprice');
    const maxprice = searchParams.get('maxprice');

    if (!location) {
      return new Response(JSON.stringify({ error: 'location is required as "lat,lng"' }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
      },
      });
    }

    const params = new URLSearchParams({ key, location, language, region });
    if (radius) params.set('radius', radius);
    if (rankby) params.set('rankby', rankby); // e.g., distance
    if (keyword) params.set('keyword', keyword);
    if (type) params.set('type', type);
    if (pagetoken) params.set('pagetoken', pagetoken);
    if (opennow) params.set('opennow', opennow);
    if (minprice) params.set('minprice', minprice);
    if (maxprice) params.set('maxprice', maxprice);

    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?${params.toString()}`;
    const r = await fetch(url);
    const data = await r.json();
    
    return new Response(JSON.stringify(data), {
      status: r.ok ? 200 : r.status,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Nearby proxy failed', details: e?.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}