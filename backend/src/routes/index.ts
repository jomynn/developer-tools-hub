import { Router } from 'express';
import { formatJsonHandler } from '../controllers/jsonController';
import { formatSqlHandler } from '../controllers/sqlController';
import { visualizeApiHandler } from '../controllers/apiVisualizerController';
import { base64Handler } from '../controllers/base64Controller';

const router = Router();

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// JSON formatter endpoints
router.post('/format-json', formatJsonHandler);

// SQL formatter endpoint
router.post('/format-sql', formatSqlHandler);

// API visualizer endpoint
router.post('/visualize-api', visualizeApiHandler);

// Base64 encode/decode endpoint
router.post('/base64', base64Handler);

export default router;
