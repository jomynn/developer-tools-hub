import { validateJson, formatJson, minifyJson } from '../jsonFormatter';

describe('jsonFormatter utility', () => {
  describe('validateJson', () => {
    it('should validate correct JSON', () => {
      const result = validateJson('{"name": "John", "age": 30}');
      expect(result.isValid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it('should invalidate incorrect JSON', () => {
      const result = validateJson('{name: "John"}');
      expect(result.isValid).toBe(false);
      expect(result.error).toBeDefined();
    });

    it('should validate arrays', () => {
      const result = validateJson('[1, 2, 3]');
      expect(result.isValid).toBe(true);
    });

    it('should validate nested objects', () => {
      const result = validateJson('{"user": {"name": "John", "age": 30}}');
      expect(result.isValid).toBe(true);
    });

    it('should handle empty object', () => {
      const result = validateJson('{}');
      expect(result.isValid).toBe(true);
    });

    it('should handle null', () => {
      const result = validateJson('null');
      expect(result.isValid).toBe(true);
    });
  });

  describe('formatJson', () => {
    it('should format JSON with indentation', () => {
      const input = '{"name":"John","age":30}';
      const result = formatJson(input);
      expect(result).toContain('  ');
      expect(result).toContain('\n');
      expect(JSON.parse(result)).toEqual({ name: 'John', age: 30 });
    });

    it('should format nested objects', () => {
      const input = '{"user":{"name":"John","age":30}}';
      const result = formatJson(input);
      expect(result).toContain('  ');
      expect(result.split('\n').length).toBeGreaterThan(3);
    });

    it('should throw error for invalid JSON', () => {
      expect(() => formatJson('{invalid}')).toThrow();
    });
  });

  describe('minifyJson', () => {
    it('should minify formatted JSON', () => {
      const input = `{
  "name": "John",
  "age": 30
}`;
      const result = minifyJson(input);
      expect(result).toBe('{"name":"John","age":30}');
      expect(result).not.toContain('\n');
      expect(result).not.toContain('  ');
    });

    it('should handle arrays', () => {
      const input = '[1, 2, 3]';
      const result = minifyJson(input);
      expect(result).toBe('[1,2,3]');
    });

    it('should throw error for invalid JSON', () => {
      expect(() => minifyJson('{invalid}')).toThrow();
    });
  });
});
