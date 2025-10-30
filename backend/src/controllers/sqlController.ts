import { Request, Response } from 'express';
import { format } from 'sql-formatter';
import { SqlFormatRequest, SqlFormatResponse } from '../types';

/**
 * Controller for SQL formatting operations
 */
export const formatSqlHandler = async (
  req: Request<{}, {}, SqlFormatRequest>,
  res: Response<SqlFormatResponse>
) => {
  try {
    const { sql } = req.body;

    if (!sql) {
      return res.status(400).json({
        success: false,
        error: 'SQL string is required'
      });
    }

    // Format SQL using sql-formatter library
    const formatted = format(sql, {
      language: 'sql',
      tabWidth: 2,
      keywordCase: 'upper',
      linesBetweenQueries: 2
    });

    res.json({
      success: true,
      result: formatted
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to format SQL'
    });
  }
};
