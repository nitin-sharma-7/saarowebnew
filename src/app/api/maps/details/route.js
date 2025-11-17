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
    const place_id = searchParams.get('place_id');
    const fields = searchParams.get('fields') || 'geometry,address_component,formatted_address';
    const sessiontoken = searchParams.get('sessiontoken');
    const language = searchParams.get('language') || 'en';

    if (!place_id) {
      return new Response(JSON.stringify({ error: 'place_id is required' }), {
        status: 400,
        headers: {
          'Content-Type': 'application/json',
        },
      });
    }

    const params = new URLSearchParams({ place_id, fields, key, language });
    if (sessiontoken) params.set('sessiontoken', sessiontoken);

    const url = `https://maps.googleapis.com/maps/api/place/details/json?${params.toString()}`;
    const r = await fetch(url);
    const data = await r.json();
    
    return new Response(JSON.stringify(data), {
      status: r.ok ? 200 : r.status,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Details proxy failed', details: e?.message }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}