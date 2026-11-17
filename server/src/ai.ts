import { ServerParsedIntent } from './types.js';
import { logger } from './logger.js';

const STACK_KEYWORDS: Record<string, string> = {
  python: 'Python',
  py: 'Python',
  react: 'React',
  'react.js': 'React',
  'reactjs': 'React',
  node: 'Node.js',
  'node.js': 'Node.js',
  nodejs: 'Node.js',
  express: 'Express.js',
  fastapi: 'FastAPI',
  gemini: 'Gemini AI',
  llm: 'Gemini AI',
  ai: 'AI Integration',
  ml: 'Machine Learning',
  'machine learning': 'Machine Learning',
  faiss: 'FAISS',
  vector: 'Vector Search',
  vectordb: 'Vector Search',
  mongodb: 'MongoDB',
  mongo: 'MongoDB',
  sql: 'SQL',
  sqlite: 'SQLite',
  postgres: 'PostgreSQL',
  postgresql: 'PostgreSQL',
  mysql: 'MySQL',
  firebase: 'Firebase',
  websockets: 'WebSockets',
  websocket: 'WebSockets',
  monaco: 'Monaco Editor',
  typescript: 'JavaScript / TypeScript',
  javascript: 'JavaScript / TypeScript',
  js: 'JavaScript / TypeScript',
  ts: 'JavaScript / TypeScript',
  java: 'Java',
  tailwind: 'Tailwind CSS',
};

export interface AIParseResult {
  intent: ServerParsedIntent;
  debug: {
    provider: 'Gemini' | 'OpenAI' | 'Heuristic';
    durationMs: number;
    matchedKeywords?: string[];
    geminiStatus?: number;
    openaiStatus?: number;
    errorNotice?: string;
  };
}

/**
 * Fallback intent parsing running deterministically in Node.js
 */
export function parseIntentHeuristic(text: string): { intent: ServerParsedIntent; matchedKeywords: string[] } {
  const lower = text.toLowerCase();

  const detectedStack = new Set<string>();
  const matchedKeywords: string[] = [];

  for (const [key, canonical] of Object.entries(STACK_KEYWORDS)) {
    const regex = new RegExp(`\\b${key.replace('.', '\\.')}\\b`, 'i');
    if (regex.test(lower)) {
      detectedStack.add(canonical);
      matchedKeywords.push(key);
    }
  }

  let seniority: ServerParsedIntent['seniority'] = 'Mid';
  if (/\b(founding|founder|first engineer|0 to 1|early employee)\b/i.test(lower)) {
    seniority = 'Founding';
  } else if (/\b(senior|sr|lead|staff|principal|head)\b/i.test(lower)) {
    seniority = 'Senior';
  } else if (/\b(junior|jr|intern|internship|graduate|entry)\b/i.test(lower)) {
    seniority = 'Junior';
  }

  let stage: ServerParsedIntent['companyStage'] = 'Growth / Scaleup';
  if (/\b(seed|series a|stealth|startup|mvp|pre-seed|early-stage)\b/i.test(lower)) {
    stage = 'Early Startup';
  } else if (/\b(enterprise|big tech|faang|fortune|corporate)\b/i.test(lower)) {
    stage = 'Enterprise / Big Tech';
  } else if (/\b(agency|studio|client|consulting)\b/i.test(lower)) {
    stage = 'Agency / Studio';
  }

  let role = 'Full Stack Engineer';
  const isAI = /\b(ai|llm|ml|machine learning|agent|rag|nlp|computer vision)\b/i.test(lower);
  const isBackend = /\b(backend|api|server|microservice|database|distributed)\b/i.test(lower);
  const isFrontend = /\b(frontend|ui|ux|web developer|react dev)\b/i.test(lower);
  const isFounding = seniority === 'Founding' || /\b(founding engineer|generalist)\b/i.test(lower);

  if (isFounding) {
    role = 'Founding AI / Full-Stack Engineer';
  } else if (isAI && isBackend) {
    role = 'AI & Backend Systems Engineer';
  } else if (isAI) {
    role = 'AI / Machine Learning Engineer';
  } else if (isBackend) {
    role = 'Backend & API Engineer';
  } else if (isFrontend) {
    role = 'Frontend & UI Engineer';
  } else if (detectedStack.has('React') || detectedStack.has('Node.js')) {
    role = 'Full Stack (MERN / React / Node) Engineer';
  }

  let tone: ServerParsedIntent['tone'] = 'systematic & technical';
  if (stage === 'Early Startup' || seniority === 'Founding') {
    tone = 'scrappy & direct';
  } else if (isFrontend || stage === 'Agency / Studio') {
    tone = 'balanced & impact-driven';
  }

  const keyFocus: string[] = [];
  if (isAI) keyFocus.push('AI Intent Pipelines & Vector Search');
  if (detectedStack.has('WebSockets') || /real-?time/i.test(lower)) keyFocus.push('Real-Time WebSockets & Collaboration');
  if (isBackend) keyFocus.push('Scalable REST & Async APIs');
  if (isFounding) keyFocus.push('Rapid 0-to-1 MVP Prototyping');
  if (keyFocus.length === 0) {
    keyFocus.push('Full-Stack Architecture & Production Shipping');
  }

  const stackList = Array.from(detectedStack);
  if (stackList.length === 0) {
    stackList.push('React', 'Node.js', 'Python', 'FastAPI');
  }

  const intent: ServerParsedIntent = {
    role,
    seniority,
    companyStage: stage,
    tone,
    targetStack: stackList,
    keyFocus,
    intentSummary: `Recruiter seeking a ${seniority} ${role} specializing in ${stackList.slice(0, 3).join(', ')}.`,
    sourceText: text,
    confidence: Math.min(0.98, 0.78 + stackList.length * 0.05),
    isCustomQuery: true,
  };

  return { intent, matchedKeywords };
}

// In-memory query cache to prevent redundant Gemini API calls and stay within rate limits
const queryCache = new Map<string, AIParseResult>();

/**
 * Parses recruiter intent using Gemini or OpenAI if API keys are set,
 * or immediately falls back to high-accuracy deterministic heuristic parser.
 * Logs full diagnostic information at each stage.
 */
export async function parseIntentWithAI(query: string): Promise<AIParseResult> {
  const startTime = performance.now();
  const queryPreview = query.length > 70 ? query.slice(0, 70) + '...' : query;
  const cacheKey = query.trim().toLowerCase();

  // Check cache first
  if (queryCache.has(cacheKey)) {
    logger.success('CACHE', `Returning cached AI intent for: "${queryPreview}" (<1ms)`);
    const cached = queryCache.get(cacheKey)!;
    return {
      intent: cached.intent,
      debug: {
        ...cached.debug,
        durationMs: 1,
      },
    };
  }

  logger.info('INTENT-PARSER', `Processing query: "${queryPreview}" (${query.length} chars)`);

  const geminiApiKey = process.env.GEMINI_API_KEY;
  const geminiModel = process.env.GEMINI_MODEL || 'gemini-3.5-flash';
  const openaiApiKey = process.env.OPENAI_API_KEY;

  // 1. Check Gemini Provider
  if (geminiApiKey) {
    const maskedKey = geminiApiKey.slice(0, 4) + '...' + geminiApiKey.slice(-4);
    logger.info('GEMINI', `Attempting ${geminiModel} parsing (Key: ${maskedKey})`);
    const apiStart = performance.now();

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${geminiModel}:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `You are an intent parser for an engineering portfolio. Analyze the recruiter query or job description and output ONLY valid JSON matching this schema:
{
  "role": string,
  "seniority": "Junior" | "Mid" | "Senior" | "Lead" | "Founding" | "General",
  "companyStage": "Early Startup" | "Growth / Scaleup" | "Enterprise / Big Tech" | "Agency / Studio" | "General",
  "tone": "scrappy & direct" | "systematic & technical" | "balanced & impact-driven",
  "targetStack": string[],
  "keyFocus": string[],
  "intentSummary": string,
  "confidence": number
}

Recruiter Query: "${query}"`,
                  },
                ],
              },
            ],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.2,
            },
          }),
        }
      );

      const apiDuration = Math.round(performance.now() - apiStart);

      if (response.ok) {
        const json = await response.json();
        const rawContent = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawContent) {
          const parsed: ServerParsedIntent = JSON.parse(rawContent);
          logger.success(
            'GEMINI',
            `Parsed intent in ${apiDuration}ms → Role: "${parsed.role}", Seniority: "${parsed.seniority}", Tone: "${parsed.tone}"`
          );
          logger.info('GEMINI', `Detected Stack: [${parsed.targetStack.join(', ')}]`);

          const result: AIParseResult = {
            intent: {
              ...parsed,
              sourceText: query,
              isCustomQuery: true,
            },
            debug: {
              provider: 'Gemini',
              durationMs: Math.round(performance.now() - startTime),
              geminiStatus: response.status,
            },
          };
          queryCache.set(cacheKey, result);
          return result;
        }
      } else {
        const errText = await response.text();
        logger.warn(
          'GEMINI',
          `Gemini API returned status ${response.status} (${response.statusText}): ${errText.slice(0, 160)}`
        );
        if (response.status === 403 || response.status === 404) {
          logger.warn(
            'GEMINI',
            `Tip: Ensure GEMINI_API_KEY is an API key from Google AI Studio (https://aistudio.google.com), typically starting with 'AIzaSy'.`
          );
        }
        logger.warn('AI-ENGINE', 'Flipping over to deterministic heuristic engine...');
      }
    } catch (e: any) {
      logger.error('GEMINI', `Network/fetch failed to Gemini: ${e.message}`);
      logger.warn('AI-ENGINE', 'Flipping over to deterministic heuristic engine...');
    }
  }

  // 2. Check OpenAI Provider
  if (openaiApiKey) {
    const maskedKey = openaiApiKey.slice(0, 4) + '...' + openaiApiKey.slice(-4);
    logger.info('OPENAI', `Attempting OpenAI gpt-4o-mini parsing (Key: ${maskedKey})`);
    const apiStart = performance.now();

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openaiApiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: `You are an intent parser for an engineering portfolio. Extract structured JSON:
{ "role": string, "seniority": string, "companyStage": string, "tone": string, "targetStack": string[], "keyFocus": string[], "intentSummary": string, "confidence": number }`,
            },
            { role: 'user', content: query },
          ],
          response_format: { type: 'json_object' },
          temperature: 0.2,
        }),
      });

      const apiDuration = Math.round(performance.now() - apiStart);

      if (response.ok) {
        const data = await response.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        logger.success(
          'OPENAI',
          `Parsed intent in ${apiDuration}ms → Role: "${parsed.role}", Seniority: "${parsed.seniority}"`
        );
        const result: AIParseResult = {
          intent: {
            ...parsed,
            sourceText: query,
            isCustomQuery: true,
          },
          debug: {
            provider: 'OpenAI',
            durationMs: Math.round(performance.now() - startTime),
            openaiStatus: response.status,
          },
        };
        queryCache.set(cacheKey, result);
        return result;
      } else {
        const errText = await response.text();
        logger.warn('OPENAI', `OpenAI API returned status ${response.status}: ${errText.slice(0, 200)}`);
        logger.warn('AI-ENGINE', 'Flipping over to deterministic heuristic engine...');
      }
    } catch (e: any) {
      logger.error('OPENAI', `Fetch failed to OpenAI: ${e.message}`);
      logger.warn('AI-ENGINE', 'Flipping over to deterministic heuristic engine...');
    }
  }

  // 3. Deterministic Heuristic Engine
  logger.info('HEURISTIC', 'Executing deterministic token-matching NLP parser (<2ms)');
  const { intent, matchedKeywords } = parseIntentHeuristic(query);
  const totalDuration = Math.round(performance.now() - startTime);

  logger.success(
    'HEURISTIC',
    `Resolved: Role="${intent.role}" | Seniority="${intent.seniority}" | Tone="${intent.tone}" | Latency=${totalDuration}ms`
  );
  logger.info('HEURISTIC', `Matched Keywords: [${matchedKeywords.join(', ') || 'none (defaulted)'}]`);
  logger.info('HEURISTIC', `Extracted Stack: [${intent.targetStack.join(', ')}]`);

  const result: AIParseResult = {
    intent,
    debug: {
      provider: 'Heuristic',
      durationMs: totalDuration,
      matchedKeywords,
    },
  };
  queryCache.set(cacheKey, result);
  return result;
}
