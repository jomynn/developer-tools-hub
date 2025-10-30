/**
 * Utility functions for Base64 encoding/decoding
 */

/**
 * Encodes text to Base64
 */
export const encodeBase64 = (text: string): string => {
  return Buffer.from(text, 'utf-8').toString('base64');
};

/**
 * Decodes Base64 to text
 */
export const decodeBase64 = (base64: string): string => {
  return Buffer.from(base64, 'base64').toString('utf-8');
};

/**
 * Validates if a string is valid Base64
 */
export const isValidBase64 = (str: string): boolean => {
  try {
    return Buffer.from(str, 'base64').toString('base64') === str;
  } catch {
    return false;
  }
};
