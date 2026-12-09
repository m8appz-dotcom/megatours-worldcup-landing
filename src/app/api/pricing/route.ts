import { NextResponse } from 'next/server';
import pricing from '@/config/pricing.json';

// Static export: the pricing config is emitted at build time as /api/pricing.
// Saving from /admin is not available on static hosting (on Vercel the write never persisted either).
export const dynamic = 'force-static';

export async function GET() {
  return NextResponse.json(pricing);
}
