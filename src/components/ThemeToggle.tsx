"use client";

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [mounted, setMounted] = useState(false);
  // resolvedTheme turns the default "system" into light or dark, so the icon matches the page
  const { resolvedTheme, setTheme } = useTheme();

  // Wait for component to mount to avoid hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <button
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="p-2 rounded-md bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200"
      aria-label="Toggle theme"
    >
      {resolvedTheme === 'dark' ? '🌙' : '☀️'}
    </button>
  );
}
