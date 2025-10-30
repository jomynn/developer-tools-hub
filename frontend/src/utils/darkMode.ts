/**
 * Dark mode utilities
 */

const DARK_MODE_KEY = 'darkMode';

/**
 * Get initial dark mode state
 */
export const getInitialDarkMode = (): boolean => {
  const stored = localStorage.getItem(DARK_MODE_KEY);
  if (stored !== null) {
    return stored === 'true';
  }
  // Default to system preference
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
};

/**
 * Save dark mode state
 */
export const saveDarkMode = (isDark: boolean): void => {
  localStorage.setItem(DARK_MODE_KEY, String(isDark));
};

/**
 * Apply dark mode to document
 */
export const applyDarkMode = (isDark: boolean): void => {
  if (isDark) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};
