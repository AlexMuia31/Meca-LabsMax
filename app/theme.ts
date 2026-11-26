'use client';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    surface2: string;
    accentText: string;
    accentSoft: string;
    footer: string;
  }
  interface PaletteOptions {
    surface2?: string;
    accentText?: string;
    accentSoft?: string;
    footer?: string;
  }
}

const BLUE = '#5590f1';
import { display, body } from '@/lib/fonts';

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  defaultColorScheme: 'dark',
  colorSchemes: {
    dark: {
      palette: {
        primary: { main: BLUE, light: '#7aa8f5', dark: '#3f7ee6', contrastText: '#07101f' },
        background: { default: '#0b0c0f', paper: '#14161b' },
        text: { primary: '#f2f4f8', secondary: '#a2a8b4', disabled: '#6b7180' },
        divider: 'rgba(242,244,248,0.09)',
        surface2: '#1a1d23',
        accentText: '#6a9ff3',
        accentSoft: 'rgba(85,144,241,0.14)',
        footer: '#07080a',
      },
    },
    light: {
      palette: {
        primary: { main: BLUE, light: '#7aa8f5', dark: '#3f7ee6', contrastText: '#07101f' },
        background: { default: '#f6f7fa', paper: '#ffffff' },
        text: { primary: '#0d1220', secondary: '#566074', disabled: '#8a92a3' },
        divider: 'rgba(13,18,32,0.10)',
        surface2: '#eef1f6',
        accentText: '#2459c4',
        accentSoft: 'rgba(85,144,241,0.16)',
        footer: '#eceff4',
      },
    },
  },
  shape: { borderRadius: 4 }, // sx borderRadius: 6 = 24px, 8 = 32px
  typography: {
    fontFamily: body,
    h1: { fontFamily: display, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05, fontSize: 'clamp(2.75rem, 1rem + 5vw, 5.5rem)' },
    h2: { fontFamily: display, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.05, fontSize: 'clamp(2rem, 1.2rem + 2.5vw, 3.5rem)' },
    h3: { fontFamily: display, fontWeight: 700, letterSpacing: '-0.01em', lineHeight: 1.2, fontSize: 'clamp(1.125rem, 1rem + 0.75vw, 1.5rem)' },
    h4: { fontFamily: display, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, fontSize: 'clamp(1.5rem, 1.2rem + 1.25vw, 2.25rem)' },
    body1: { fontSize: 'clamp(1rem, 0.95rem + 0.25vw, 1.125rem)', lineHeight: 1.6 },
    body2: { fontSize: 'clamp(0.875rem, 0.8rem + 0.35vw, 1rem)', lineHeight: 1.6 },
    caption: { fontSize: 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)' },
    overline: { fontWeight: 700, letterSpacing: '0.08em', lineHeight: 1.4 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 999, minHeight: 48, paddingInline: '1.4rem', fontSize: '0.95rem' },
        outlined: ({ theme }) => ({
          color: (theme.vars ?? theme).palette.text.primary,
          borderColor: (theme.vars ?? theme).palette.divider,
          '&:hover': { borderColor: (theme.vars ?? theme).palette.text.primary, background: 'transparent' },
        }),
        contained: { '&:hover': { transform: 'translateY(-1px)' } },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 999, fontWeight: 500 } } },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: 12, background: (theme.vars ?? theme).palette.background.default }),
      },
    },
    MuiLink: { defaultProps: { underline: 'none' } },
  },
});

export default theme;
