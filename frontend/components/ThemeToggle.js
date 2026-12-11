'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { AnimatedMoonIcon, AnimatedSunIcon } from './AnimatedIcons';

export default function ThemeToggle({ compact = false }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <button className={`icon-button ${compact ? 'compact' : ''}`} aria-label="Change theme" type="button">
        <AnimatedSunIcon size={17} />
      </button>
    );
  }

  const dark = resolvedTheme === 'dark';
  return (
    <button
      type="button"
      className={`icon-button ${compact ? 'compact' : ''}`}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={`Switch to ${dark ? 'light' : 'dark'} theme`}
      title={`Switch to ${dark ? 'light' : 'dark'} theme`}
    >
      {dark ? <AnimatedSunIcon size={17} /> : <AnimatedMoonIcon size={17} />}
    </button>
  );
}
