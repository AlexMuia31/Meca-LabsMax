'use client';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import CloudOutlined from '@mui/icons-material/CloudOutlined';
import AutoAwesomeOutlined from '@mui/icons-material/AutoAwesomeOutlined';
import { Eyebrow, Section, SectionHead } from './ui';
import Reveal from './Reveal';

const CORE = ['Product and UX design', 'iOS and Android', 'React and Next.js web apps', 'SaaS dashboards', 'App Store launch', 'Ongoing support'];
const SIDE = [
  { icon: <CloudOutlined />, title: 'Cloud and DevOps', text: 'AWS, Google Cloud and Azure set up so releases are calm and downtime is rare.' },
  { icon: <AutoAwesomeOutlined />, title: 'AI and data', text: 'Search, assistants and analytics added to your product, tested before they ship.' },
];
const STACK = 'React · Next.js · React Native · Flutter · Swift · Kotlin · Node.js · Python · PostgreSQL · AWS · Google Cloud · OpenAI';

export default function Services() {
  return (
    <Section id="services" sx={(t) => ({ bgcolor: '#101216', ...t.applyStyles('light', { bgcolor: '#eef1f6' }) })}>
      <SectionHead eyebrow="What we do" title="Apps first. Everything they need behind them." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1.3fr 1fr' }, gap: 2.5 }}>
        <Reveal sx={(t) => ({ borderRadius: '24px', p: { xs: 4, md: 6 }, border: '1px solid rgba(85,144,241,.25)', display: 'flex', flexDirection: 'column', gap: 2.5, minHeight: { md: 420 }, background: `linear-gradient(160deg, #1b2a47 0%, ${(t.vars ?? t).palette.background.paper} 60%)`, ...t.applyStyles('light', { background: 'linear-gradient(160deg, #dbe7fc 0%, #ffffff 60%)' }) })}>
          <Eyebrow sx={{ m: 0 }}>Core service</Eyebrow>
          <Typography variant="h4" component="h3">Mobile and web apps</Typography>
          <Typography color="text.secondary" sx={{ maxWidth: '44ch' }}>
            Product design, iOS and Android, and web platforms, built by one team from a single plan. We handle the screens your users see and the systems that keep them fast.
          </Typography>
          <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 'auto', display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, gap: 1.2 }}>
            {CORE.map((c) => (
              <Box component="li" key={c} sx={{ display: 'flex', alignItems: 'center', gap: 1, typography: 'body2', '&::before': { content: '""', width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main' } }}>{c}</Box>
            ))}
          </Box>
        </Reveal>
        <Box sx={{ display: 'grid', gap: 2.5 }}>
          {SIDE.map((s) => (
            <Reveal key={s.title} sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '24px', p: { xs: 3, md: 3.5 }, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ color: 'primary.main', display: 'flex' }}>{s.icon}</Box>
              <Typography variant="h3">{s.title}</Typography>
              <Typography variant="body2" color="text.secondary">{s.text}</Typography>
            </Reveal>
          ))}
        </Box>
      </Box>
      <Reveal sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, mt: 2.5 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mr: 0.5 }}>We also build</Typography>
        {['Blockchain apps', 'ERP and internal tools', 'System integrations'].map((c) => (
          <Chip key={c} label={c} variant="outlined" sx={{ bgcolor: 'background.paper', height: 38, px: 0.5 }} />
        ))}
      </Reveal>
      <Reveal sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mt: 5, pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="body2" sx={{ fontWeight: 700 }}>Tools we use most</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ flex: 1, minWidth: 240 }}>{STACK}</Typography>
        <Link href="#contact" sx={{ color: 'accentText', fontWeight: 700, typography: 'body2' }}>Full tech stack →</Link>
      </Reveal>
    </Section>
  );
}
