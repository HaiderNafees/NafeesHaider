import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'nh-theme';

const query = () => window.matchMedia('(prefers-color-scheme: dark)');
const systemTheme = () => (query().matches ? 'dark' : 'light');

function storedTheme() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

function initialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme) {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }
  return storedTheme() || systemTheme();
}

/**
 * Theme resolution order:
 *   1. explicit choice saved in localStorage
 *   2. the device preference (and live system changes while no choice is saved)
 *
 * The pre-paint script in index.html applies the same resolution before React
 * mounts, so there is no flash of the wrong theme.
 */
export default function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  // Follow the device while the visitor has not made an explicit choice.
  useEffect(() => {
    const media = query();
    const onChange = () => {
      if (!storedTheme()) setTheme(media.matches ? 'dark' : 'light');
    };

    media.addEventListener?.('change', onChange);
    return () => media.removeEventListener?.('change', onChange);
  }, []);

  // Keep the document, browser UI and scrollbars in sync.
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#0E0E0C' : '#F2EFE7');
    }
  }, [theme]);

  // Reflect a change made in another tab.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;
      if (event.newValue === 'light' || event.newValue === 'dark') {
        setTheme(event.newValue);
      } else {
        setTheme(systemTheme());
      }
    };

    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === 'dark' ? 'light' : 'dark';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* private mode: the theme still applies for this visit */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
