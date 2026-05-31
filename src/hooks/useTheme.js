import { useState, useEffect } from 'react';

// ─── useTheme ─────────────────────────────────────────────────────────────────
// Manages dark/light mode state and syncs it with the HTML data-theme attribute.
// Default is 'dark'. Can be extended to persist preference in localStorage.

function useTheme() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  return { theme, toggleTheme };
}

export default useTheme;
