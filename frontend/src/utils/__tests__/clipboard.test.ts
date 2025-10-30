import { describe, it, expect, vi, beforeEach } from 'vitest';
import { copyToClipboard } from '../clipboard';

describe('clipboard utility', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('copyToClipboard', () => {
    it('should copy text to clipboard successfully', async () => {
      const testText = 'Hello, World!';
      const result = await copyToClipboard(testText);

      expect(result).toBe(true);
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith(testText);
    });

    it('should handle empty string', async () => {
      const result = await copyToClipboard('');

      expect(result).toBe(true);
      expect(navigator.clipboard.writeText).toHaveBeenCalledWith('');
    });

    it('should handle clipboard API errors', async () => {
      vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValueOnce(
        new Error('Clipboard error')
      );

      const result = await copyToClipboard('test');

      expect(result).toBe(false);
    });
  });
});
