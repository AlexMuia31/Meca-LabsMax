import 'server-only';

/** Minimal client for the Perplexity Sonar API. Requires PERPLEXITY_API_KEY. */
const ENDPOINT = 'https://api.perplexity.ai/v1/sonar';
export const hasKey = () => !!process.env.PERPLEXITY_API_KEY;

export type Msg = { role: 'system' | 'user' | 'assistant'; content: string };

export async function sonar(messages: Msg[], { maxTokens = 600, model = 'sonar' } = {}): Promise<string> {
  const r = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages, max_tokens: maxTokens, temperature: 0.4 }),
    cache: 'no-store',
  });
  if (!r.ok) throw new Error(`Perplexity API ${r.status}`);
  const j = await r.json();
  const text: string = j?.choices?.[0]?.message?.content ?? '';
  return text.replace(/\[\d+\]/g, '').replace(/\*\*(.+?)\*\*/g, '$1').trim();
}

export const STUDIO_PROMPT = `You are the MecaLabs assistant on meca-labs.com. MecaLabs is a US-based product studio (HQ Delaware; hubs in London, Nairobi, Bengaluru, Singapore, São Paulo) that designs and builds mobile and web apps, plus cloud/DevOps, AI features, blockchain apps, ERP/internal tools and integrations.
Facts: most MVPs launch in 8-12 weeks; working software every two weeks; written estimate within two business days of a short call; clients own all code; support plans after launch; engineers reply to inquiries within one business day. Contact: business@meca-labs.com.
Be warm and brief (2-4 sentences), plain language. Only state prices using these ranges: Under $25k, $25k-$75k, $75k-$150k, $150k+. When someone seems ready, offer to draft an email to the team. No markdown, no citations, no links.`;

export const DRAFT_PROMPT =
  "Write a short, friendly project inquiry email from a prospective client to the MecaLabs team. Plain text only, no subject line, no markdown, no placeholders in brackets, under 160 words. Sign with the sender's name and email.";

export const MOCKUP_PROMPT = `You turn an app or website idea into content for a quick UI mockup. Reply with ONLY a JSON object, no prose:
{"name":"short brand name, max 14 chars","c":"#hex brand color, medium saturation","greet":"tiny greeting","hero":["big value","small caption","button"],
"chips":["4 short filter labels"],"items":[["title","meta","value"],["title","meta","value"],["title","meta","value"]],
"det":["detail title","one sentence",[["v","label"],["v","label"],["v","label"]],"button"],"tabs":["4 tab labels"],
"feats":["3 key features, 2-3 words each"],"web":["website headline under 8 words","one sentence subhead","CTA"]}`;

/** Sonar needs alternating user/assistant turns that start with the user. */
export function normalizeTurns(raw: unknown): Msg[] {
  const list = Array.isArray(raw) ? raw : [];
  const out: Msg[] = [];
  for (const m of list.slice(-10)) {
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
    const content = String(m.content ?? '').slice(0, 2000);
    if (!out.length && m.role !== 'user') continue;
    if (out.length && out[out.length - 1].role === m.role) out[out.length - 1].content += `\n${content}`;
    else out.push({ role: m.role, content });
  }
  return out;
}
