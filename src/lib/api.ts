import { ParsedIntent } from '../types/portfolio';
import { parseIntentClientSide } from './adaptiveEngine';

export interface ParseIntentResponse {
  intent: ParsedIntent;
  latencyMs: number;
  engine: string;
}

// Remember if the backend API is unreachable/404 in this session (e.g. static hosting)
let backendUnavailable = false;

/**
 * Attempts to parse intent via the Node.js backend.
 * Falls back to client-side heuristic engine in <10ms if server is offline or times out.
 */
export async function parseIntent(queryText: string): Promise<ParseIntentResponse> {
  const startTime = performance.now();

  // If query is blank, return standard general intent
  if (!queryText.trim()) {
    const defaultIntent = parseIntentClientSide('Full stack developer React Node Python');
    return {
      intent: defaultIntent,
      latencyMs: 1,
      engine: 'Client Instant Fallback',
    };
  }

  const clientIntent = parseIntentClientSide(queryText);

  // Skip network call if input is clearly not a role/JD (e.g. email/URL) or if backend already 404'd
  if (backendUnavailable || clientIntent.confidence === 0) {
    return {
      intent: clientIntent,
      latencyMs: Math.max(2, Math.round(performance.now() - startTime)),
      engine: 'Client Instant Heuristic',
    };
  }

  // Try calling the Node.js API with a strict 2000ms timeout
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);

    const res = await fetch('/api/parse-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: queryText }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const latencyMs = data._debug?.durationMs || Math.round(performance.now() - startTime);
      const provider = data._debug?.provider;
      
      let engineName = 'Node.js Heuristic Engine';
      if (provider === 'Gemini') engineName = 'Google Gemini API';
      else if (provider === 'OpenAI') engineName = 'OpenAI GPT-4o-mini';

      return {
        intent: data.intent,
        latencyMs,
        engine: engineName,
      };
    } else if (res.status === 404 || res.status === 502 || res.status === 503) {
      backendUnavailable = true;
    }
  } catch (err) {
    // Network error or abort -> graceful instant client fallback
    backendUnavailable = true;
  }

  // Fallback to client-side parser
  const latencyMs = Math.max(2, Math.round(performance.now() - startTime));
  return {
    intent: clientIntent,
    latencyMs,
    engine: 'Client Instant Heuristic',
  };
}

/**
 * Streams bio text token by token for an authentic "live thinking" typewriter effect.
 */
export function streamBioText(
  fullText: string,
  onChunk: (textSoFar: string) => void,
  onComplete: () => void,
  speedMs: number = 18
): () => void {
  let currentIndex = 0;
  let active = true;

  const interval = setInterval(() => {
    if (!active) {
      clearInterval(interval);
      return;
    }

    // Advance by 1 to 3 characters for natural flow
    currentIndex += Math.floor(Math.random() * 2) + 1;
    if (currentIndex >= fullText.length) {
      currentIndex = fullText.length;
      onChunk(fullText);
      clearInterval(interval);
      onComplete();
    } else {
      onChunk(fullText.slice(0, currentIndex));
    }
  }, speedMs);

  // Return cancel function
  return () => {
    active = false;
    clearInterval(interval);
  };
}
