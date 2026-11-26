'use client';
import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Grow from '@mui/material/Grow';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import ChatBubbleOutlineRounded from '@mui/icons-material/ChatBubbleOutlineRounded';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { LogoMark } from './Logo';
import { postJSON } from '@/lib/client-api';
import { CONTACT_EMAIL, prefillContact } from '@/lib/faq';
import { GREETING, LOCAL_ANSWERS, fallbackDraft, isEmailIntent, isMockupIntent, type Lead } from '@/lib/assistant';

type Item = { id: number; who: 'bot' | 'me'; text: string } | { id: number; who: 'draft'; text: string; subject: string; lead: Lead };
type Step = 'name' | 'email' | 'idea' | 'budget' | 'when' | null;
const START_CHIPS = ['Draft an email to the team', 'How much does an app cost?', 'How long does it take?', 'Mock up my idea'];
let uid = 0;

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Item[]>([{ id: uid++, who: 'bot', text: GREETING }]);
  const [chips, setChips] = useState<string[]>(START_CHIPS);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState('');
  const step = useRef<Step>(null);
  const lead = useRef<Partial<Lead>>({});
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' }); }, [items, typing]);
  useEffect(() => { if (open) setTimeout(() => inputRef.current?.focus(), 80); }, [open]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  type NewItem = { who: 'bot' | 'me'; text: string } | { who: 'draft'; text: string; subject: string; lead: Lead };
  const push = (i: NewItem) => setItems((p) => [...p, { ...i, id: uid++ } as Item]);
  const say = async (t: string, delay = 400) => { setTyping(true); await new Promise((r) => setTimeout(r, delay)); setTyping(false); push({ who: 'bot', text: t }); };
  const history = () => items.filter((i) => i.who !== 'draft').map((i) => ({ role: i.who === 'me' ? 'user' : 'assistant', content: i.text }));

  async function flow(t: string) {
    const L = lead.current;
    switch (step.current) {
      case 'name': L.name = t; step.current = 'email'; return say(`Thanks, ${t.split(' ')[0]}. What email should we reply to?`);
      case 'email':
        if (!/^\S+@\S+\.\S+$/.test(t)) return say("That doesn't look like an email address. Could you check it?");
        L.email = t; step.current = 'idea'; return say('In a sentence or two, what do you want to build?');
      case 'idea': L.idea = t; step.current = 'budget'; await say('Got it. Do you have a rough budget in mind?'); return setChips(['Under $25k', '$25k – $75k', '$75k – $150k', '$150k+', 'Not sure yet']);
      case 'budget': L.budget = t; step.current = 'when'; await say('And when would you like to launch?'); return setChips(['As soon as possible', 'In 1 to 3 months', 'In 3 to 6 months', 'Just exploring']);
      case 'when': {
        L.when = t; step.current = null; setChips(['Mock up my idea', 'What happens next?']);
        const full = L as Lead;
        setTyping(true);
        const ai = await postJSON<{ draft?: string }>('/api/assistant', { mode: 'draft', lead: full });
        setTyping(false);
        push({ who: 'bot', text: "Here's a draft. You can edit it, send it from your email app, or drop it into our contact form." });
        push({ who: 'draft', text: ai?.draft || fallbackDraft(full), subject: `New project: ${full.idea.slice(0, 60)}${full.idea.length > 60 ? '…' : ''}`, lead: full });
      }
    }
  }

  async function send(raw: string) {
    const t = raw.trim();
    if (!t || typing) return;
    push({ who: 'me', text: t });
    if (step.current) return flow(t);
    if (isMockupIntent(t)) {
      await say("Let's do it. I've opened the mockup tool on the page. Describe your idea there and hit Generate.");
      document.getElementById('mockup')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('mock-idea')?.focus({ preventScroll: true }), 700);
      return;
    }
    if (isEmailIntent(t)) { step.current = 'name'; lead.current = {}; setChips([]); return say("Great, let's write it together. First, what's your name?"); }
    if (/what happens next|next step/i.test(t)) return say('An engineer reads your note, replies within one business day with a few questions, and sets up a 15-minute call. After that we send a written estimate.');

    setTyping(true);
    const ai = await postJSON<{ reply?: string }>('/api/assistant', { mode: 'chat', messages: [...history(), { role: 'user', content: t }] });
    setTyping(false);
    if (ai?.reply) return push({ who: 'bot', text: ai.reply });
    const hit = LOCAL_ANSWERS.find(([re]) => re.test(t));
    if (hit) { await say(hit[1], 200); if (/draft/.test(hit[1])) setChips(['Draft an email to the team', 'Mock up my idea']); return; }
    await say("Good question. I'd rather get you a real answer from an engineer than guess. Want me to draft a quick email with your question?", 200);
    setChips(['Yes, draft an email', 'Mock up my idea', 'How much does an app cost?']);
  }

  return (
    <>
      <Grow in={open} style={{ transformOrigin: 'bottom right' }} unmountOnExit>
        <Paper role="dialog" aria-label="MecaLabs assistant" elevation={0}
          sx={{ position: 'fixed', right: { xs: 12, sm: 20 }, bottom: { xs: 84, sm: 88 }, zIndex: 1300, width: 'min(380px, calc(100vw - 24px))', height: 'min(560px, calc(100dvh - 120px))', display: 'flex', flexDirection: 'column', border: '1px solid', borderColor: 'divider', borderRadius: '22px', overflow: 'hidden', boxShadow: '0 30px 60px -20px rgba(0,0,0,.55)' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 2.25, py: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
            <Box sx={{ width: 38, height: 38, borderRadius: '12px', bgcolor: 'accentSoft', display: 'grid', placeItems: 'center' }}><LogoMark size={15} /></Box>
            <div>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>MecaLabs assistant</Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Box component="i" sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: '#3ccf7a' }} /> Replies instantly · a human follows up
              </Typography>
            </div>
          </Box>

          <Box ref={logRef} sx={{ flex: 1, overflowY: 'auto', p: 2, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {items.map((i) => i.who === 'draft' ? <Draft key={i.id} item={i} onForm={() => { prefillContact({ name: i.lead.name, email: i.lead.email, message: i.text, budget: i.lead.budget }); setOpen(false); }} /> : (
              <Box key={i.id} sx={{ maxWidth: '86%', alignSelf: i.who === 'me' ? 'flex-end' : 'flex-start', px: 1.75, py: 1.25, borderRadius: '16px', typography: 'body2', lineHeight: 1.45, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', ...(i.who === 'me' ? { bgcolor: 'primary.main', color: 'primary.contrastText', borderBottomRightRadius: '6px' } : { bgcolor: 'surface2', borderBottomLeftRadius: '6px' }) }}>
                {i.text}
              </Box>
            ))}
            {typing && (
              <Box aria-label="Assistant is typing" sx={{ alignSelf: 'flex-start', bgcolor: 'surface2', borderRadius: '16px', px: 1.75, py: 1.5, display: 'flex', gap: 0.5, '& i': { width: 6, height: 6, borderRadius: '50%', bgcolor: 'text.secondary', animation: 'mlDot 1s infinite' }, '& i:nth-of-type(2)': { animationDelay: '.15s' }, '& i:nth-of-type(3)': { animationDelay: '.3s' }, '@keyframes mlDot': { '0%,80%,100%': { opacity: 0.25 }, '40%': { opacity: 1 } } }}>
                <i /><i /><i />
              </Box>
            )}
          </Box>

          {chips.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, px: 2, pb: 1.5 }}>
              {chips.map((c) => <Chip key={c} label={c} size="small" variant="outlined" clickable onClick={() => send(c)} />)}
            </Box>
          )}

          <Box component="form" onSubmit={(e) => { e.preventDefault(); send(text); setText(''); }} sx={{ display: 'flex', gap: 1, p: 1.5, borderTop: '1px solid', borderColor: 'divider' }}>
            <InputBase inputRef={inputRef} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask anything or describe your project" slotProps={{ input: { 'aria-label': 'Message' } }}
              sx={{ flex: 1, px: 2, py: 0.75, borderRadius: 999, bgcolor: 'background.default', border: '1px solid', borderColor: 'divider', typography: 'body2', '&.Mui-focused': { borderColor: 'primary.main' }, '& input:focus-visible': { outline: 'none' } }} />
            <IconButton type="submit" aria-label="Send" sx={{ width: 44, height: 44, bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.light' } }}>
              <ArrowForwardRounded fontSize="small" />
            </IconButton>
          </Box>
        </Paper>
      </Grow>

      <Fab color="primary" aria-label={open ? 'Close assistant' : 'Chat with the MecaLabs assistant'} aria-expanded={open} onClick={() => setOpen((o) => !o)}
        sx={{ position: 'fixed', right: { xs: 14, sm: 20 }, bottom: { xs: 14, sm: 20 }, zIndex: 1300, boxShadow: '0 12px 28px -8px rgba(85,144,241,.6)' }}>
        {open ? <CloseRounded /> : <ChatBubbleOutlineRounded />}
      </Fab>
    </>
  );
}

function Draft({ item, onForm }: { item: Extract<Item, { who: 'draft' }>; onForm: () => void }) {
  const [body, setBody] = useState(item.text);
  const [copied, setCopied] = useState(false);
  return (
    <Box sx={{ alignSelf: 'stretch', bgcolor: 'background.default', border: '1px solid', borderColor: 'divider', borderRadius: '14px', p: 1.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', typography: 'caption', color: 'text.secondary', mb: 0.75 }}><span>To: {CONTACT_EMAIL}</span><span>Draft</span></Box>
      <InputBase multiline fullWidth value={body} onChange={(e) => setBody(e.target.value)} maxRows={9} slotProps={{ input: { 'aria-label': 'Email draft' } }} sx={{ typography: 'caption', mb: 1.25, alignItems: 'flex-start' }} />
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, '& .MuiButton-root': { minHeight: 32, px: 1.5, fontSize: '0.75rem' } }}>
        <Button variant="contained" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(item.subject)}&body=${encodeURIComponent(body)}`}>Open in email</Button>
        <Button variant="outlined" onClick={onForm}>Use contact form</Button>
        <Button variant="outlined" onClick={async () => { try { await navigator.clipboard.writeText(body); setCopied(true); } catch { /* clipboard blocked */ } }}>{copied ? 'Copied' : 'Copy'}</Button>
      </Box>
    </Box>
  );
}
