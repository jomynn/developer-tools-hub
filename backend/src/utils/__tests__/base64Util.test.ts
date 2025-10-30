import { encodeBase64, decodeBase64, isValidBase64 } from '../base64Util';

describe('base64Util', () => {
  describe('encodeBase64', () => {
    it('should encode text to base64', () => {
      const result = encodeBase64('Hello World');
      expect(result).toBe('SGVsbG8gV29ybGQ=');
    });

    it('should encode empty string', () => {
      const result = encodeBase64('');
      expect(result).toBe('');
    });

    it('should handle special characters', () => {
      const result = encodeBase64('Hello 世界');
      expect(result).toBeTruthy();
      expect(decodeBase64(result)).toBe('Hello 世界');
    });

    it('should handle unicode characters', () => {
      const text = '😀🎉🚀';
      const encoded = encodeBase64(text);
      expect(decodeBase64(encoded)).toBe(text);
    });
  });

  describe('decodeBase64', () => {
    it('should decode base64 to text', () => {
      const result = decodeBase64('SGVsbG8gV29ybGQ=');
      expect(result).toBe('Hello World');
    });

    it('should decode empty string', () => {
      const result = decodeBase64('');
      expect(result).toBe('');
    });

    it('should handle padded base64', () => {
      const result = decodeBase64('dGVzdA==');
      expect(result).toBe('test');
    });
  });

  describe('isValidBase64', () => {
    it('should validate correct base64', () => {
      expect(isValidBase64('SGVsbG8gV29ybGQ=')).toBe(true);
    });

    it('should invalidate incorrect base64', () => {
      expect(isValidBase64('Hello World')).toBe(false);
    });

    it('should validate empty string', () => {
      expect(isValidBase64('')).toBe(true);
    });

    it('should invalidate base64 with invalid characters', () => {
      expect(isValidBase64('SGVs@#$%bG8=')).toBe(false);
    });
  });

  describe('encode/decode roundtrip', () => {
    it('should preserve data through encode/decode cycle', () => {
      const original = 'The quick brown fox jumps over the lazy dog';
      const encoded = encodeBase64(original);
      const decoded = decodeBase64(encoded);
      expect(decoded).toBe(original);
    });

    it('should handle JSON data', () => {
      const original = '{"name":"John","age":30}';
      const encoded = encodeBase64(original);
      const decoded = decodeBase64(encoded);
      expect(decoded).toBe(original);
    });
  });
});
