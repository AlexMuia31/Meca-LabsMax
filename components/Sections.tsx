import Image from 'next/image';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CheckRounded from '@mui/icons-material/CheckRounded';
import FormatQuoteRounded from '@mui/icons-material/FormatQuoteRounded';
import { Eyebrow, Section, SectionHead } from './ui';
import Reveal from './Reveal';
import { display } from '@/lib/fonts';

const STEPS = [
  ['Discover', 'We learn your users, goals and constraints, then agree on scope, timeline and the metric we will move.'],
  ['Design', 'Clickable prototypes you can test with real users before a line of production code is written.'],
  ['Build', 'Two-week sprints, a live demo at the end of each, and a staging app you can try anytime.'],
  ['Launch and grow', 'Store submission, monitoring and a support plan so the app keeps improving after day one.'],
];

export function Process() {
  return (
    <Section id="process">
      <SectionHead eyebrow="How we work" title="A clear path from idea to launch" lead="No black box. You get a weekly demo, a shared roadmap and a direct line to the engineers building your product." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' }, gap: { xs: 4, md: 2.5 } }}>
        {STEPS.map(([t, d], i) => (
          <Reveal key={t} sx={{ pt: 3, borderTop: '2px solid', borderColor: 'primary.main' }}>
            <Box sx={{ fontFamily: display, fontWeight: 800, color: 'accentText', fontSize: '0.95rem', mb: 1.5 }}>0{i + 1}</Box>
            <Typography variant="h3" sx={{ mb: 1 }}>{t}</Typography>
            <Typography variant="body2" color="text.secondary">{d}</Typography>
          </Reveal>
        ))}
      </Box>
    </Section>
  );
}

const HUBS = [
  ['Delaware, USA', 'Headquarters'], ['London', 'EMEA delivery'], ['Nairobi', 'Engineering'],
  ['Bengaluru', 'Engineering'], ['Singapore', 'APAC delivery'], ['São Paulo', 'LATAM delivery'],
];

export function Team() {
  return (
    <Section id="team" tight>
      <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1.1fr 1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
        <Reveal sx={{ position: 'relative', aspectRatio: '3 / 2', borderRadius: '32px', overflow: 'hidden' }}>
          <Image src="/assets/team.webp" alt="MecaLabs team collaborating around a table with laptops" fill sizes="(max-width: 900px) 100vw, 55vw" style={{ objectFit: 'cover' }} />
        </Reveal>
        <Reveal>
          <Eyebrow>Who you&apos;ll work with</Eyebrow>
          <Typography variant="h2" sx={{ mb: 2.5 }}>Real engineers. No hand-offs to strangers.</Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            The people on your first call are the people who build your product. Headquartered in Delaware, with teams across six hubs so someone is always moving your project forward.
          </Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 3 }}>
            {HUBS.map(([c, r]) => (
              <Box key={c} sx={{ py: 1.75, borderTop: '1px solid', borderColor: 'divider', typography: 'body2', fontWeight: 500 }}>
                {c}
                <Typography variant="caption" color="text.secondary" component="span" sx={{ display: 'block' }}>{r}</Typography>
              </Box>
            ))}
          </Box>
        </Reveal>
      </Box>
    </Section>
  );
}

export function Quote() {
  return (
    <Section tight>
      <Reveal component="figure" sx={{ m: 0, bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: '32px', p: { xs: 4, md: 10 }, display: 'grid', gridTemplateColumns: { md: 'auto 1fr' }, gap: 3 }}>
        <FormatQuoteRounded sx={{ fontSize: 56, opacity: 0.7 }} />
        <div>
          <Box component="blockquote" sx={{ m: 0, mb: 3, fontFamily: display, fontWeight: 700, fontSize: 'clamp(1.5rem, 1.1rem + 1.6vw, 2.4rem)', lineHeight: 1.2, letterSpacing: '-0.01em', maxWidth: '30ch' }}>
            &ldquo;They felt like part of our team from week one. Patients now book in two minutes, and our front desk finally has time to breathe.&rdquo;
          </Box>
          <Box component="figcaption" sx={{ typography: 'body2', opacity: 0.8 }}>Operations Director, 40-clinic healthcare network</Box>
        </div>
      </Reveal>
    </Section>
  );
}

const MODELS = [
  { t: 'MVP sprint', best: 'Best for founders validating an idea', d: 'A focused build of your core product, ready to put in front of real users and investors.', li: ['Fixed scope and price', 'Design and build included'] },
  { t: 'Full product build', best: 'Best for launching or rebuilding an app', d: 'End-to-end design, engineering and launch of a production mobile or web app.', li: ['Milestone-based pricing', 'Launch and 90-day support'], featured: true },
  { t: 'Dedicated team', best: 'Best for ongoing roadmaps', d: 'A team of designers and engineers working as an extension of yours, month to month.', li: ['Scale up or down monthly', 'Around-the-clock coverage'] },
];

export function Models() {
  return (
    <Section tight>
      <SectionHead eyebrow="Ways to work together" title="Pick the setup that fits" />
      <Box sx={{ display: 'grid', gridTemplateColumns: { md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
        {MODELS.map((m) => (
          <Reveal key={m.t} sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: m.featured ? 'primary.main' : 'divider', borderRadius: '24px', p: { xs: 3, md: 3.75 }, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            <Typography variant="h3">{m.t}</Typography>
            <Typography variant="caption" color="text.secondary">{m.best}</Typography>
            <Typography variant="body2" color="text.secondary">{m.d}</Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 1, display: 'grid', gap: 1 }}>
              {m.li.map((l) => (
                <Box component="li" key={l} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start', typography: 'body2' }}>
                  <CheckRounded sx={{ fontSize: 18, color: 'primary.main', mt: '3px' }} /> {l}
                </Box>
              ))}
            </Box>
          </Reveal>
        ))}
      </Box>
    </Section>
  );
}
