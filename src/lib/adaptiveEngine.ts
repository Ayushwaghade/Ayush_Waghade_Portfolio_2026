import {
  ParsedIntent,
  Project,
  ProjectScore,
  AdaptiveHighlight,
  ProfileData,
  SkillCategory,
} from '../types/portfolio';

// Common tech keywords mapped to canonical labels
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

/**
 * Fast client-side intent parser running in <5ms.
 * Extracts role, seniority, company stage, stack, and tone from free-form text or pasted JDs.
 */
export function parseIntentClientSide(input: string): ParsedIntent {
  const text = input.trim();
  const lower = text.toLowerCase();

  // Detect Stack
  const detectedStack = new Set<string>();
  for (const [key, canonical] of Object.entries(STACK_KEYWORDS)) {
    // word boundary regex
    const regex = new RegExp(`\\b${key.replace('.', '\\.')}\\b`, 'i');
    if (regex.test(lower)) {
      detectedStack.add(canonical);
    }
  }

  // Detect Seniority
  let seniority: ParsedIntent['seniority'] = 'Mid';
  if (/\b(founding|founder|first engineer|0 to 1|early employee)\b/i.test(lower)) {
    seniority = 'Founding';
  } else if (/\b(senior|sr|lead|staff|principal|head)\b/i.test(lower)) {
    seniority = 'Senior';
  } else if (/\b(junior|jr|intern|internship|graduate|entry)\b/i.test(lower)) {
    seniority = 'Junior';
  }

  // Detect Company Stage
  let stage: ParsedIntent['companyStage'] = 'Growth / Scaleup';
  if (/\b(seed|series a|stealth|startup|mvp|pre-seed|early-stage|incubator)\b/i.test(lower)) {
    stage = 'Early Startup';
  } else if (/\b(enterprise|big tech|faang|fortune|corporate|large scale)\b/i.test(lower)) {
    stage = 'Enterprise / Big Tech';
  } else if (/\b(agency|studio|client|consulting|freelance)\b/i.test(lower)) {
    stage = 'Agency / Studio';
  }

  // Detect Role Type
  let role = 'Full Stack Engineer';
  const isAI = /\b(ai|llm|ml|machine learning|agent|rag|nlp|computer vision|genai)\b/i.test(lower);
  const isBackend = /\b(backend|api|server|microservice|database|distributed|python backend)\b/i.test(lower);
  const isFrontend = /\b(frontend|ui|ux|web developer|react dev|client-side)\b/i.test(lower);
  const isFullstack = /\b(full[\s-]?stack|mern|software engineer|swe|developer|web app|sde)\b/i.test(lower);
  const isFounding = seniority === 'Founding' || /\b(founding engineer|generalist|hacker)\b/i.test(lower);

  const hasAnySignal =
    detectedStack.size > 0 || isAI || isBackend || isFrontend || isFullstack || isFounding;

  // Reject non-job / unrelated inputs (e.g. email addresses, URLs, random strings)
  const looksLikeEmailOrUrl =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text) || /^https?:\/\/\S+$/i.test(text);

  if (!hasAnySignal || looksLikeEmailOrUrl) {
    return {
      role: 'Unrecognized Query',
      seniority: 'Mid',
      companyStage: 'Growth / Scaleup',
      tone: 'systematic & technical',
      targetStack: [],
      keyFocus: [],
      intentSummary:
        'No engineering role or tech stack keywords detected. Try a role (e.g. "Backend Engineer") or stack (e.g. "Python, FastAPI, React").',
      sourceText: input,
      confidence: 0,
      isCustomQuery: false,
    };
  }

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
  } else if (detectedStack.has('React') || detectedStack.has('Node.js') || isFullstack) {
    role = 'Full Stack (MERN / React / Node) Engineer';
  }

  // Detect Tone
  let tone: ParsedIntent['tone'] = 'systematic & technical';
  if (stage === 'Early Startup' || seniority === 'Founding') {
    tone = 'scrappy & direct';
  } else if (isFrontend || stage === 'Agency / Studio') {
    tone = 'balanced & impact-driven';
  }

  // Extract Key Focus Areas
  const keyFocus: string[] = [];
  if (isAI) keyFocus.push('AI Intent Pipelines & Vector Search');
  if (detectedStack.has('WebSockets') || /real-?time/i.test(lower)) keyFocus.push('Real-Time WebSockets & Collaboration');
  if (isBackend) keyFocus.push('Scalable REST & Async APIs');
  if (isFounding) keyFocus.push('Rapid 0-to-1 MVP Prototyping');
  if (keyFocus.length === 0) {
    keyFocus.push('Full-Stack Architecture & Production Shipping');
  }

  const stackList = Array.from(detectedStack);
  const stackSummary = stackList.length > 0 ? ` with expertise in ${stackList.slice(0, 3).join(', ')}` : '';
  const intentSummary = `Recruiter seeking a ${seniority} ${role}${stackSummary}.`;

  const confidence = Math.min(
    0.99,
    0.55 + stackList.length * 0.08 + (isAI || isBackend || isFrontend || isFullstack ? 0.15 : 0)
  );

  return {
    role,
    seniority,
    companyStage: stage,
    tone,
    targetStack: stackList,
    keyFocus,
    intentSummary,
    sourceText: input,
    confidence: Number(confidence.toFixed(2)),
    isCustomQuery: true,
  };
}

/**
 * Score and re-order projects based on the parsed recruiter intent.
 * Employs deterministic scoring based on stack overlap, domain match, and tag density.
 */
export function scoreProjects(projects: Project[], intent: ParsedIntent): ProjectScore[] {
  const targetLower = intent.targetStack.map((s) => s.toLowerCase());
  const isAIIntent = intent.role.toLowerCase().includes('ai') || intent.role.toLowerCase().includes('machine learning');
  const isFullstackIntent = intent.role.toLowerCase().includes('full stack') || targetLower.includes('react');
  const isFoundingIntent = intent.seniority === 'Founding' || intent.companyStage === 'Early Startup';

  return projects
    .map((project) => {
      let score = 50; // base score
      const matchReasons: string[] = [];
      const matchingSkills: string[] = [];

      // Stack overlap (+12 pts per matching technology)
      project.stack.forEach((tech) => {
        const lowerTech = tech.toLowerCase();
        if (targetLower.some((t) => lowerTech.includes(t) || t.includes(lowerTech))) {
          score += 14;
          matchingSkills.push(tech);
        }
      });

      // Domain relevance bonus
      if (isAIIntent && project.primaryDomain === 'ai-ml') {
        score += 24;
        matchReasons.push('Direct AI/ML domain match');
      }
      if (isFullstackIntent && project.primaryDomain === 'fullstack') {
        score += 24;
        matchReasons.push('Direct Full Stack / Real-Time match');
      }

      // Hackathon / Founding factor
      if (isFoundingIntent && project.id === 'klause') {
        score += 15;
        matchReasons.push('Complex 0-to-1 multi-module architecture');
      }
      if (isFoundingIntent && project.id === 'codeinterview') {
        score += 15;
        matchReasons.push('Real-time collaborative MVP execution');
      }

      // Check tag matches
      project.matchTags.forEach((tag) => {
        if (targetLower.includes(tag)) {
          score += 5;
        }
      });

      // Select most appropriate adaptive highlight
      let chosenHighlight: AdaptiveHighlight = project.adaptiveHighlights[0];
      if (isAIIntent) {
        const aiH = project.adaptiveHighlights.find((h) => h.domain === 'ai');
        if (aiH) chosenHighlight = aiH;
      } else if (isFullstackIntent) {
        const fsH = project.adaptiveHighlights.find((h) => h.domain === 'fullstack' || h.domain === 'systems');
        if (fsH) chosenHighlight = fsH;
      } else if (isFoundingIntent) {
        const stH = project.adaptiveHighlights.find((h) => h.domain === 'startup');
        if (stH) chosenHighlight = stH;
      }

      // Cap between 60 and 99
      const normalizedScore = Math.min(99, Math.max(65, Math.round(score)));

      if (matchingSkills.length > 0) {
        matchReasons.push(`Stack overlap: ${matchingSkills.slice(0, 3).join(', ')}`);
      }

      return {
        projectId: project.id,
        score: normalizedScore,
        matchReasons,
        matchingSkills,
        highlight: chosenHighlight,
      };
    })
    .sort((a, b) => b.score - a.score);
}

/**
 * Filter / spotlight skills matching the current intent.
 */
export function getHighlightedSkills(
  categories: SkillCategory[],
  intent: ParsedIntent
): { category: string; skills: { name: string; isHighlighted: boolean; level?: string }[] }[] {
  const targetLower = intent.targetStack.map((s) => s.toLowerCase());

  return categories.map((cat) => ({
    category: cat.name,
    skills: cat.skills.map((skill) => {
      const skillLower = skill.name.toLowerCase();
      const isMatch =
        targetLower.some((t) => skillLower.includes(t) || t.includes(skillLower)) ||
        skill.tags.some((tag) => targetLower.includes(tag));

      return {
        name: skill.name,
        level: skill.level,
        isHighlighted: isMatch,
      };
    }),
  }));
}

/**
 * Generates an adaptive bio customized for the recruiter's specific intent.
 * 100% grounded in Ayush's real background — zero hallucinations.
 */
export function generateAdaptiveBio(profile: ProfileData, intent: ParsedIntent): string {
  const isAI = intent.role.toLowerCase().includes('ai') || intent.role.toLowerCase().includes('machine learning');
  const isFounding = intent.seniority === 'Founding' || intent.companyStage === 'Early Startup';
  const isFullstack = intent.role.toLowerCase().includes('full stack') || intent.targetStack.includes('React');

  if (isFounding) {
    return `Full Stack & AI Engineer and 2x National Hackathon Champion built for high-velocity early-stage environments. From architecting KLAUSE (a 10-module desktop AI assistant) to CodeInterview (real-time collaborative IDE), I specialize in taking complex technical ideas from zero to a polished, production-ready MVP in record time.`;
  }

  if (isAI) {
    return `AI & Machine Learning Developer specializing in generative agent pipelines, vector retrieval (FAISS), and async Python/FastAPI architectures. Proven track record building production AI systems like KLAUSE's 10-domain intent-planner-dispatcher pipeline and agricultural computer vision models with real-world deployments.`;
  }

  if (isFullstack) {
    return `Full Stack Developer specializing in React, Node.js/Express, and low-latency WebSockets. Experienced in building complex interactive web applications—including CodeInterview, a collaborative code execution platform with sub-50ms editor sync—with a sharp eye for responsive UX, clean API contracts, and robust state management.`;
  }

  return profile.defaultBio;
}

/**
 * Generates context-aware CTA text matching the recruiter's role and stage.
 */
export function generateAdaptiveCTA(intent: ParsedIntent): { headline: string; buttonText: string; subject: string } {
  if (intent.seniority === 'Founding' || intent.companyStage === 'Early Startup') {
    return {
      headline: `Open to high-impact Founding Engineer & Early-Stage roles.`,
      buttonText: `Let's Build Something Great`,
      subject: `Exploring Founding / Early-Stage Opportunity with Ayush Waghade`,
    };
  }

  if (intent.role.toLowerCase().includes('ai') || intent.role.toLowerCase().includes('machine learning')) {
    return {
      headline: `Looking to bring real-world AI pipelines & agent architectures to your team?`,
      buttonText: `Discuss AI Engineering Roles`,
      subject: `AI Engineering Opportunity with Ayush Waghade`,
    };
  }

  return {
    headline: `Open to Full Stack & Systems Engineering opportunities.`,
    buttonText: `Get in Touch`,
    subject: `Software Engineering Opportunity with Ayush Waghade`,
  };
}

/**
 * Serializes query string to URL search params or hash.
 */
export function serializeQueryToUrl(query: string): void {
  try {
    const url = new URL(window.location.href);
    if (query.trim()) {
      url.searchParams.set('q', query.trim());
    } else {
      url.searchParams.delete('q');
    }
    window.history.replaceState({}, '', url.toString());
  } catch (e) {
    // ignore in SSR or non-browser environments
  }
}

/**
 * Reads query string from URL search params.
 */
export function readQueryFromUrl(): string {
  try {
    const url = new URL(window.location.href);
    return url.searchParams.get('q') || '';
  } catch (e) {
    return '';
  }
}
