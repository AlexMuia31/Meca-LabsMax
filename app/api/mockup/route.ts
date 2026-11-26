import { NextResponse } from 'next/server';
import { MOCKUP_PROMPT, hasKey, sonar } from '@/lib/pplx';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  if (!hasKey()) return NextResponse.json({ error: 'Mockups not configured' }, { status: 503 });
  try {
    const { idea = '', type = 'app' } = await req.json();
    const kind = type === 'web' ? 'Website' : 'Mobile app';
    const out = await sonar([{ role: 'system', content: MOCKUP_PROMPT }, { role: 'user', content: `${kind} idea: ${String(idea).slice(0, 400)}` }], { maxTokens: 700 });
    const match = out.match(/\{[\s\S]*\}/);
    const spec = match ? JSON.parse(match[0]) : null;
    if (!spec) throw new Error('No JSON in reply');
    return NextResponse.json({ spec }); // validated and merged client-side by buildSpec()
  } catch (e) {
    console.error('mockup error', e);
    return NextResponse.json({ error: 'Mockup unavailable' }, { status: 502 });
  }
}
