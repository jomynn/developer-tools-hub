import { Request, Response } from 'express';
import { VisualizeApiRequest, VisualizeApiResponse } from '../types';
import { parseXmlToJson } from '../utils/xmlParser';

/**
 * Controller for API response visualization
 */
export const visualizeApiHandler = async (
  req: Request<{}, {}, VisualizeApiRequest>,
  res: Response<VisualizeApiResponse>
) => {
  try {
    const { data, format } = req.body;

    if (!data) {
      return res.status(400).json({
        success: false,
        error: 'Data is required'
      });
    }

    let result: any;

    if (format === 'json') {
      // Parse and validate JSON
      try {
        result = JSON.parse(data);
      } catch (error) {
        return res.status(400).json({
          success: false,
          error: 'Invalid JSON format'
        });
      }
    } else if (format === 'xml') {
      // Parse XML to JSON for visualization
      try {
        result = parseXmlToJson(data);
      } catch (error) {
        return res.status(400).json({
          success: false,
          error: 'Invalid XML format'
        });
      }
    } else {
      return res.status(400).json({
        success: false,
        error: 'Invalid format. Use: json or xml'
      });
    }

    res.json({
      success: true,
      result
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to visualize API response'
    });
  }
};
