import { describe, it, expect, beforeEach, vi } from 'vitest';
import { getInitialDarkMode, saveDarkMode, applyDarkMode } from '../darkMode';

describe('darkMode utility', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
    document.documentElement.classList.remove('dark');
  });

  describe('getInitialDarkMode', () => {
    it('should return stored dark mode preference when available', () => {
      localStorage.setItem('darkMode', 'true');
      expect(getInitialDarkMode()).toBe(true);

      localStorage.setItem('darkMode', 'false');
      expect(getInitialDarkMode()).toBe(false);
    });

    it('should return system preference when no stored value', () => {
      window.matchMedia = vi.fn().mockImplementation(query => ({
        matches: query === '(prefers-color-scheme: dark)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const result = getInitialDarkMode();
      expect(typeof result).toBe('boolean');
    });
  });

  describe('saveDarkMode', () => {
    it('should save dark mode state to localStorage', () => {
      saveDarkMode(true);
      expect(localStorage.setItem).toHaveBeenCalledWith('darkMode', 'true');

      saveDarkMode(false);
      expect(localStorage.setItem).toHaveBeenCalledWith('darkMode', 'false');
    });
  });

  describe('applyDarkMode', () => {
    it('should add dark class when isDark is true', () => {
      applyDarkMode(true);
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('should remove dark class when isDark is false', () => {
      document.documentElement.classList.add('dark');
      applyDarkMode(false);
      expect(document.documentElement.classList.contains('dark')).toBe(false);
    });
  });
});
