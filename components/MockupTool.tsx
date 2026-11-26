'use client';
import { useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import PhoneIphoneRounded from '@mui/icons-material/PhoneIphoneRounded';
import { Eyebrow, Section } from './ui';
import Reveal from './Reveal';
import s from './MockupTool.module.css';
import { buildSpec, type MockSpec } from '@/lib/mockup';
import { postJSON } from '@/lib/client-api';
import { prefillContact } from '@/lib/faq';
import { display } from '@/lib/fonts';

type Kind = 'app' | 'web';
const EXAMPLES = [
  ['Fitness app', 'A fitness app with workout plans and progress tracking', 'app'],
  ['Real estate site', 'A website for a real estate agency with property listings and tours', 'web'],
  ['Food delivery', 'A food delivery app for local restaurants', 'app'],
  ['Money app', 'A money app to send payments and track spending', 'app'],
] as const;
const ini = (t: string) => t.trim().charAt(0).toUpperCase();

function PhoneHome({ m }: { m: MockSpec }) {
  return (
    <div className={s.phone} style={{ '--c': m.c } as React.CSSProperties}>
      <div className={s.scr}>
        <div className={s.sb}><span>9:41</span><span>●●●</span></div>
        <div className={s.ah}><small>{m.greet}</small><h4>{m.name}</h4></div>
        <div className={s.heroC}><small>{m.hero[1]}</small><b>{m.hero[0]}</b><em>{m.hero[2]}</em></div>
        <div className={s.chips}>{m.chips.map((c) => <span key={c}>{c}</span>)}</div>
        <div className={s.lst}>
          {m.items.map((i) => (
            <div className={s.it} key={i[0]}><i>{ini(i[0])}</i><div><b>{i[0]}</b><small>{i[1]}</small></div><s>{i[2]}</s></div>
          ))}
        </div>
        <div className={s.tb}>{m.tabs.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </div>
  );
}

function PhoneDetail({ m }: { m: MockSpec }) {
  const [t, d, kv, cta] = m.det;
  return (
    <div className={s.phone} style={{ '--c': m.c } as React.CSSProperties}>
      <div className={s.scr}>
        <div className={s.sb}><span>9:41</span><span>●●●</span></div>
        <div className={s.ah}><small>‹ Back</small></div>
        <div className={s.detImg} />
        <div className={s.det}>
          <h5>{t}</h5><p>{d}</p>
          <div className={s.kv}>{kv.map((k) => <span key={k[1]}><b>{k[0]}</b>{k[1]}</span>)}</div>
        </div>
        <div className={s.cta}>{cta}</div>
      </div>
    </div>
  );
}

function BrowserMock({ m }: { m: MockSpec }) {
  const [h, sub, cta] = m.web;
  return (
    <div className={s.browser} style={{ '--c': m.c } as React.CSSProperties}>
      <div className={s.bar}><i /><i /><i /><span>{m.name.toLowerCase().replace(/[^a-z0-9]/g, '')}.com</span></div>
      <div className={s.wn}><b>{m.name}</b><nav><span>Features</span><span>Pricing</span><span>About</span></nav><em>{cta}</em></div>
      <div className={s.wh}><div><h4>{h}</h4><p>{sub}</p><em>{cta}</em></div><div className={s.wimg} /></div>
      <div className={s.wf}>{m.feats.map((f) => <div key={f}><i>{ini(f)}</i><b>{f}</b><small>Built in from day one.</small></div>)}</div>
    </div>
  );
}

export default function MockupTool() {
  const [idea, setIdea] = useState('');
  const [kind, setKind] = useState<Kind>('app');
  const [spec, setSpec] = useState<{ m: MockSpec; kind: Kind; idea: string; ai: boolean } | null>(null);
  const [loading, setLoading] = useState(false);
  const [hint, setHint] = useState('');
  const runId = useRef(0);

  async function generate(text: string, k: Kind) {
    const id = ++runId.current;
    setLoading(true);
    const [res] = await Promise.all([
      postJSON<{ spec?: Partial<MockSpec> }>('/api/mockup', { idea: text, type: k }),
      new Promise((r) => setTimeout(r, 600)),
    ]);
    if (id !== runId.current) return;
    setSpec({ m: buildSpec(text, res?.spec), kind: k, idea: text, ai: !!res?.spec });
    setLoading(false);
  }

  const submit = (e?: React.FormEvent) => {
    e?.preventDefault();
    const t = idea.trim();
    if (t.length < 6) { setHint('Add a short description first, for example a booking app for my salon.'); return; }
    setHint('');
    generate(t, kind);
  };

  return (
    <Section id="mockup" tight>
      <Reveal sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1.1fr' }, gap: { xs: 4, md: 7 }, alignItems: 'center', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '32px', p: { xs: 3, sm: 5, md: 7 } }}>
        <div>
          <Eyebrow>Try it free</Eyebrow>
          <Typography variant="h2" sx={{ mb: 2 }}>See your idea before you spend a dollar</Typography>
          <Typography color="text.secondary" sx={{ mb: 3.5 }}>
            Describe your app or website in a sentence. Our assistant sketches a quick first mockup you can bring to your call.
          </Typography>
          <Box component="form" onSubmit={submit} noValidate sx={{ display: 'grid', gap: 2 }}>
            <TextField
              label="Your idea"
              multiline
              minRows={3}
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. An app for my bakery where customers order ahead and earn rewards"
              slotProps={{ htmlInput: { maxLength: 400, id: 'mock-idea' } }}
              error={!!hint}
              helperText={hint || ' '}
            />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'center' } }}>
              <ToggleButtonGroup exclusive value={kind} onChange={(_, v) => v && setKind(v)} aria-label="Mockup type" size="small"
                sx={{ bgcolor: 'background.default', borderRadius: 999, p: 0.5, '& .MuiToggleButtonGroup-grouped': { border: 0, borderRadius: '999px !important', px: 2, textTransform: 'none', fontWeight: 700 } }}>
                <ToggleButton value="app">Mobile app</ToggleButton>
                <ToggleButton value="web">Website</ToggleButton>
              </ToggleButtonGroup>
              <Button type="submit" variant="contained" endIcon={<AutoAwesomeRounded />} sx={{ flex: 1 }} disabled={loading}>
                {loading ? 'Sketching…' : 'Generate mockup'}
              </Button>
            </Stack>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {EXAMPLES.map(([l, t, k]) => (
                <Chip key={l} label={l} variant="outlined" clickable onClick={() => { setIdea(t); setKind(k); setHint(''); generate(t, k); }} />
              ))}
            </Box>
          </Box>
        </div>

        <Box aria-live="polite" sx={(t) => ({ minHeight: { xs: 380, md: 470 }, display: 'grid', placeItems: 'center', borderRadius: '24px', border: '1px solid', borderColor: 'divider', p: { xs: 2, sm: 3 }, background: `radial-gradient(120% 80% at 70% 20%, ${(t.vars ?? t).palette.accentSoft}, transparent 60%), ${(t.vars ?? t).palette.background.default}` })}>
          {loading ? (
            <div className={s.dots} aria-label="Generating"><i /><i /><i /></div>
          ) : spec ? (
            <Box className={s.pop} sx={{ width: '100%', display: 'grid', gap: 2.5, justifyItems: 'center' }}>
              {spec.kind === 'web' ? <BrowserMock m={spec.m} /> : <div className={s.phones}><PhoneHome m={spec.m} /><PhoneDetail m={spec.m} /></div>}
              <Box sx={{ width: '100%', display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <Box sx={{ fontFamily: display, fontWeight: 800, fontSize: '1.4rem' }}>{spec.m.name}</Box>
                  <Typography variant="caption" color="text.secondary">Key features: {spec.m.feats.join(', ')}</Typography>
                </div>
                <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
                  <Button size="small" variant="outlined" sx={{ minHeight: 40 }} onClick={() => { const k = spec.kind === 'web' ? 'app' : 'web'; setKind(k); generate(spec.idea, k); }}>
                    {spec.kind === 'web' ? 'See as app' : 'See as website'}
                  </Button>
                  <Button size="small" variant="contained" sx={{ minHeight: 40, m: '0 !important' }} onClick={() => prefillContact({ message: `I tried the mockup tool for "${spec.m.name}" (${spec.kind === 'web' ? 'website' : 'mobile app'}).\n\nIdea: ${spec.idea}\n\nKey features: ${spec.m.feats.join(', ')}` })}>
                    Send this idea to us
                  </Button>
                </Stack>
              </Box>
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center', color: 'text.disabled' }}>
              <PhoneIphoneRounded sx={{ fontSize: 40, mb: 1 }} />
              <Typography variant="body2">Your mockup will appear here</Typography>
            </Box>
          )}
        </Box>
      </Reveal>
    </Section>
  );
}
