import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { storage } from '../utils/storage';
import { STORAGE_KEYS } from '../constants';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  // Load theme preference on mount
  useEffect(() => {
    const loadTheme = () => {
      const saved = storage.get(STORAGE_KEYS.THEME_PREFERENCE);

      if (saved !== null) {
        setIsDark(saved === 'dark');
      } else {
        // Fall back to system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setIsDark(prefersDark);
      }
      setIsInitialized(true);
    };

    loadTheme();
  }, []);

  // Apply theme to DOM
  useEffect(() => {
    if (!isInitialized) return;

    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');

    // Dispatch custom event for other components
    window.dispatchEvent(
      new CustomEvent('themechange', {
        detail: { isDark },
      })
    );
  }, [isDark, isInitialized]);

  // Listen for system theme changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = e => {
      // Only auto-switch if user hasn't set a preference
      if (storage.get(STORAGE_KEYS.THEME_PREFERENCE) === null) {
        setIsDark(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const toggle = useCallback(() => {
    setIsDark(prev => {
      const newValue = !prev;
      storage.set(STORAGE_KEYS.THEME_PREFERENCE, newValue ? 'dark' : 'light');
      return newValue;
    });
  }, []);

  const setTheme = useCallback(dark => {
    setIsDark(dark);
    storage.set(STORAGE_KEYS.THEME_PREFERENCE, dark ? 'dark' : 'light');
  }, []);

  const value = {
    isDark,
    theme: isDark ? 'dark' : 'light',
    toggle,
    setTheme,
    isInitialized,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

export default ThemeContext;
