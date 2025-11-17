import { doctorDummyData } from '@/components/data/doctorDummyData';

export async function GET() {
  // Optionally compute slugs here
  return new Response(JSON.stringify(doctorDummyData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}