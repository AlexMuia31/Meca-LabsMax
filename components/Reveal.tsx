'use client';
import { useEffect, useRef, useState } from 'react';
import Box, { type BoxProps } from '@mui/material/Box';

/** Fades content up as it scrolls into view. Content is fully visible without JavaScript. */
export default function Reveal({ children, ...props }: BoxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'hidden' | 'shown'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) return; // already on screen: leave as is
    setState('hidden');
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setState('shown'); io.disconnect(); } },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = state === 'idle' ? '' : state === 'hidden' ? 'reveal' : 'reveal in';
  return (
    <Box ref={ref} className={[props.className, cls].filter(Boolean).join(' ')} {...props}>
      {children}
    </Box>
  );
}
