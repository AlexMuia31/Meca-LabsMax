'use client';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DarkModeOutlined from '@mui/icons-material/DarkModeOutlined';
import LightModeOutlined from '@mui/icons-material/LightModeOutlined';
import { useColorScheme } from '@mui/material/styles';

/** Switches between dark and light mode. MUI remembers the choice for return visits. */
export default function ThemeToggle() {
  const { mode, systemMode, setMode } = useColorScheme();
  const current = (mode === 'system' ? systemMode : mode) ?? 'dark';
  const next = current === 'light' ? 'dark' : 'light';
  return (
    <Tooltip title={`Switch to ${next} mode`}>
      <IconButton
        aria-label={`Switch to ${next} mode`}
        onClick={() => setMode(next)}
        sx={{ width: 42, height: 42, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', color: 'text.primary', '&:hover': { borderColor: 'primary.main', bgcolor: 'background.paper' } }}
      >
        {/* Render both and let CSS pick, so the icon is right before hydration */}
        <DarkModeOutlined fontSize="small" sx={(t) => ({ display: 'block', ...t.applyStyles('light', { display: 'none' }) })} />
        <LightModeOutlined fontSize="small" sx={(t) => ({ display: 'none', ...t.applyStyles('light', { display: 'block' }) })} />
      </IconButton>
    </Tooltip>
  );
}
