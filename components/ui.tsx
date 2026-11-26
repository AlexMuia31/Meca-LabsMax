import Box, { type BoxProps } from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Reveal from './Reveal';

export function Section({ children, id, tight, sx, ...rest }: BoxProps & { tight?: boolean }) {
  return (
    <Box component="section" id={id} sx={[{ py: tight ? 0 : { xs: 8, md: 13 }, pb: tight ? { xs: 8, md: 13 } : undefined, scrollMarginTop: 72 }, ...(Array.isArray(sx) ? sx : [sx])]} {...rest}>
      <Container maxWidth="lg">{children}</Container>
    </Box>
  );
}

export function Eyebrow({ children, sx }: { children: React.ReactNode; sx?: BoxProps['sx'] }) {
  return (
    <Typography variant="overline" component="span" sx={[{ display: 'block', color: 'accentText', mb: 2 }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </Typography>
  );
}

export function SectionHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <Reveal sx={{ display: 'grid', gridTemplateColumns: { md: '1fr 1fr' }, gap: { xs: 2, md: 6 }, alignItems: 'end', mb: { xs: 5, md: 7 } }}>
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Typography variant="h2">{title}</Typography>
      </div>
      {lead && <Typography color="text.secondary" sx={{ maxWidth: '54ch' }}>{lead}</Typography>}
    </Reveal>
  );
}
