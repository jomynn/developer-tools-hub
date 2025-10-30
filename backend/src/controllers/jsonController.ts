import { Request, Response } from 'express';
import { JsonFormatRequest, JsonFormatResponse } from '../types';
import { validateJson, formatJson, minifyJson } from '../utils/jsonFormatter';

/**
 * Controller for JSON formatting operations
 */
export const formatJsonHandler = async (
  req: Request<{}, {}, JsonFormatRequest>,
  res: Response<JsonFormatResponse>
) => {
  try {
    const { json, action } = req.body;

    if (!json) {
      return res.status(400).json({
        success: false,
        error: 'JSON string is required'
      });
    }

    // Validate JSON first
    const validation = validateJson(json);

    if (action === 'validate') {
      return res.json({
        success: true,
        isValid: validation.isValid,
        error: validation.error
      });
    }

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        error: validation.error || 'Invalid JSON'
      });
    }

    // Perform action
    let result: string;
    switch (action) {
      case 'format':
        result = formatJson(json);
        break;
      case 'minify':
        result = minifyJson(json);
        break;
      default:
        return res.status(400).json({
          success: false,
          error: 'Invalid action. Use: format, minify, or validate'
        });
    }

    res.json({
      success: true,
      result,
      isValid: true
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to process JSON'
    });
  }
};
