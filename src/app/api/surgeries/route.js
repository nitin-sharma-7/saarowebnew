import { surgeryData } from '@/components/data/surgeryData';

export async function GET() {
  return new Response(JSON.stringify(surgeryData), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
    },
  });
}