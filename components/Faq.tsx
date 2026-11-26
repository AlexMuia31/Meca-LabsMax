'use client';
import { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AddRounded from '@mui/icons-material/AddRounded';
import { Eyebrow, Section } from './ui';
import { FAQ } from '@/lib/faq';

export default function Faq() {
  const [open, setOpen] = useState<number | false>(0);
  return (
    <Section id="faq" tight>
      <Box sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1.4fr' }, gap: { xs: 4, md: 8 } }}>
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <Typography variant="h2">Questions we hear a lot</Typography>
        </div>
        <div>
          {FAQ.map((f, i) => (
            <Accordion
              key={f.q}
              disableGutters
              elevation={0}
              square
              expanded={open === i}
              onChange={(_, e) => setOpen(e ? i : false)}
              sx={{ bgcolor: 'transparent', borderBottom: '1px solid', borderColor: 'divider', '&::before': { display: 'none' } }}
            >
              <AccordionSummary
                expandIcon={<AddRounded sx={{ color: 'primary.main' }} />}
                sx={{ px: 0, py: 1, '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'rotate(45deg)' } }}
              >
                <Typography sx={{ fontWeight: 700 }}>{f.q}</Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, pt: 0, pb: 3 }}>
                <Typography variant="body2" color="text.secondary" sx={{ maxWidth: '60ch' }}>{f.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </Box>
    </Section>
  );
}
