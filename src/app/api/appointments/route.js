export async function POST(request) {
  try {
    const data = await request.json() || {};
    // TODO: validate and persist in backend service/DB
    // For now, echo back with id
    const id = Math.random().toString(36).slice(2);
    return new Response(JSON.stringify({ id, status: 'received', data }), {
      status: 201,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Failed to create appointment' }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }
}