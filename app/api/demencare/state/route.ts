import { NextResponse } from 'next/server';
import { snapshot } from '@/lib/demencare/store';
import { ensureScheduler } from '@/lib/demencare/engine';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  ensureScheduler();
  return NextResponse.json(snapshot(), { headers: { 'Cache-Control': 'no-store' } });
}
