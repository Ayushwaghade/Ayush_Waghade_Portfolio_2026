import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { parseIntentWithAI } from './ai.js';
import { logger } from './logger.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// HTTP Request Logging Middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const start = performance.now();
  const method = req.method;
  const url = req.originalUrl || req.url;

  // Log on response completion
  res.on('finish', () => {
    const duration = Math.round(performance.now() - start);
    let detail = '';
    if (req.body && req.body.query) {
      const q = String(req.body.query);
      detail = `query: "${q.length > 40 ? q.slice(0, 40) + '...' : q}" (${q.length} chars)`;
    } else if (req.body && req.body.text) {
      const t = String(req.body.text);
      detail = `text: "${t.length > 40 ? t.slice(0, 40) + '...' : t}"`;
    }
    logger.http(method, url, res.statusCode, duration, detail);
  });

  next();
});

// Health Check Endpoint
app.get('/api/health', (req: Request, res: Response) => {
  const geminiModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
  const provider = process.env.GEMINI_API_KEY
    ? `Gemini (${geminiModel})`
    : process.env.OPENAI_API_KEY
    ? 'OpenAI GPT-4o-mini'
    : 'Deterministic Local Heuristic';

  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    aiProvider: provider,
    nodeVersion: process.version,
    uptimeSeconds: Math.round(process.uptime()),
  });
});

// Parse Recruiter Intent Endpoint
app.post('/api/parse-intent', async (req: Request, res: Response) => {
  try {
    const { query } = req.body;
    if (!query || typeof query !== 'string') {
      logger.warn('API', 'Rejected request with missing or invalid query parameter');
      return res.status(400).json({ error: 'Query string is required in request body.' });
    }

    const result = await parseIntentWithAI(query);
    return res.json({
      intent: result.intent,
      _debug: result.debug,
    });
  } catch (error: any) {
    logger.error('API', 'Unhandled error processing /api/parse-intent', error);
    res.status(500).json({ error: 'Internal server error while parsing intent.' });
  }
});

// SSE Streaming Rewrite Endpoint
app.post('/api/stream-rewrite', (req: Request, res: Response) => {
  const { text } = req.body;
  if (!text) {
    logger.warn('STREAM', 'Stream request missing required text field');
    return res.status(400).json({ error: 'Text field is required for streaming' });
  }

  logger.info('STREAM', `Starting SSE text stream (${text.length} chars)`);

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  const tokens = text.split(' ');
  let i = 0;

  const interval = setInterval(() => {
    if (i < tokens.length) {
      res.write(`data: ${JSON.stringify({ chunk: tokens[i] + ' ' })}\n\n`);
      i++;
    } else {
      res.write(`data: [DONE]\n\n`);
      clearInterval(interval);
      res.end();
      logger.success('STREAM', `SSE stream finished successfully (${tokens.length} tokens delivered)`);
    }
  }, 22);

  req.on('close', () => {
    clearInterval(interval);
    logger.info('STREAM', 'Client closed stream connection');
  });
});

// Determine active AI Provider name for startup banner
const geminiModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
const activeProvider = process.env.GEMINI_API_KEY
  ? `Google Gemini (${geminiModel})`
  : process.env.OPENAI_API_KEY
  ? 'OpenAI GPT-4o-mini'
  : 'Deterministic Local Heuristic (No Key)';

app.listen(PORT, () => {
  logger.banner(PORT, activeProvider);
});
