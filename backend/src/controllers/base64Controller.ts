import { Request, Response } from 'express';
import { Base64Request, Base64Response } from '../types';
import { encodeBase64, decodeBase64, isValidBase64 } from '../utils/base64Util';

/**
 * Controller for Base64 encoding/decoding operations
 */
export const base64Handler = async (
  req: Request<{}, {}, Base64Request>,
  res: Response<Base64Response>
) => {
  try {
    const { text, action } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        error: 'Text is required'
      });
    }

    let result: string;

    if (action === 'encode') {
      result = encodeBase64(text);
    } else if (action === 'decode') {
      // Validate Base64 before decoding
      if (!isValidBase64(text)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid Base64 string'
        });
      }
      try {
        result = decodeBase64(text);
      } catch (error) {
        return res.status(400).json({
          success: false,
          error: 'Failed to decode Base64 string'
        });
      }
    } else {
      return res.status(400).json({
        success: false,
        error: 'Invalid action. Use: encode or decode'
      });
    }

    res.json({
      success: true,
      result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to process Base64'
    });
  }
};
