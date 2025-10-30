import { describe, it, expect } from 'vitest';
import { isProcessShortcut } from '../keyboard';

describe('keyboard utility', () => {
  describe('isProcessShortcut', () => {
    it('should return true for Ctrl+Enter', () => {
      const event = new KeyboardEvent('keydown', {
        key: 'Enter',
        ctrlKey: true,
      });

      expect(isProcessShortcut(event)).toBe(true);
    });

    it('should return true for Meta+Enter (Mac)', () => {
      const event = new KeyboardEvent('keydown', {
        key: 'Enter',
        metaKey: true,
      });

      expect(isProcessShortcut(event)).toBe(true);
    });

    it('should return false for Enter without modifier', () => {
      const event = new KeyboardEvent('keydown', {
        key: 'Enter',
      });

      expect(isProcessShortcut(event)).toBe(false);
    });

    it('should return false for Ctrl without Enter', () => {
      const event = new KeyboardEvent('keydown', {
        key: 'a',
        ctrlKey: true,
      });

      expect(isProcessShortcut(event)).toBe(false);
    });
  });
});
