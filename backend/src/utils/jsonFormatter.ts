/**
 * Utility functions for JSON formatting operations
 */

/**
 * Validates if a string is valid JSON
 */
export const validateJson = (jsonString: string): { isValid: boolean; error?: string } => {
  try {
    JSON.parse(jsonString);
    return { isValid: true };
  } catch (error) {
    return {
      isValid: false,
      error: error instanceof Error ? error.message : 'Invalid JSON'
    };
  }
};

/**
 * Formats JSON string with indentation
 */
export const formatJson = (jsonString: string): string => {
  const parsed = JSON.parse(jsonString);
  return JSON.stringify(parsed, null, 2);
};

/**
 * Minifies JSON string by removing whitespace
 */
export const minifyJson = (jsonString: string): string => {
  const parsed = JSON.parse(jsonString);
  return JSON.stringify(parsed);
};
