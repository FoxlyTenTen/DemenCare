import { NextRequest, NextResponse } from 'next/server';
import { handleMcp } from '@/lib/demencare/mcp';
import { ensureScheduler } from '@/lib/demencare/engine';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

// MCP server (Streamable HTTP, JSON responses) used by the Agora agent.
// Optional shared secret: set DEMENCARE_MCP_TOKEN and the agent sends it.
function authorised(request: NextRequest): boolean {
  const expected = process.env.DEMENCARE_MCP_TOKEN;
  return !expected || request.headers.get('x-demencare-token') === expected;
}

export async function POST(request: NextRequest) {
  ensureScheduler();
  if (!authorised(request)) {
    return NextResponse.json({ error: 'unauthorised' }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } },
      { status: 400 },
    );
  }
  const batch = Array.isArray(body) ? body : [body];
  const results = (
    await Promise.all(batch.map((m) => handleMcp(m as Parameters<typeof handleMcp>[0])))
  ).filter((r) => r !== null);
  if (results.length === 0) return new NextResponse(null, { status: 202 });
  return NextResponse.json(Array.isArray(body) ? results : results[0]);
}

export async function GET() {
  // No server-initiated stream; clients use POST only.
  return new NextResponse('Method Not Allowed', { status: 405, headers: { Allow: 'POST' } });
}
