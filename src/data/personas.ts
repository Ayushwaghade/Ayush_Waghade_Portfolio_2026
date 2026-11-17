import { ParsedIntent } from '../types/portfolio';

export interface PersonaPreset {
  id: string;
  label: string;
  iconName: string;
  description: string;
  query: string;
  intent: ParsedIntent;
}

export const PERSONA_PRESETS: PersonaPreset[] = [
  {
    id: 'ai-agents',
    label: '⚡ AI & Multi-Agent Systems',
    iconName: 'Cpu',
    description: 'Specializes in LLM orchestration, FAISS vector search, and autonomous intent pipelines.',
    query: 'Looking for an AI / Machine Learning Engineer with Python, Gemini/LLM experience, and vector databases.',
    intent: {
      role: 'AI / Agent Systems Engineer',
      seniority: 'Senior',
      companyStage: 'Early Startup',
      tone: 'scrappy & direct',
      targetStack: ['Python', 'Gemini AI', 'FastAPI', 'FAISS', 'Vector Search', 'Machine Learning'],
      keyFocus: ['Autonomous intent pipelines', 'RAG & Vector retrieval', 'Desktop & Edge AI integration'],
      intentSummary: 'Recruiter seeking an engineer with hands-on generative AI, embedding search, and agent orchestration skills.',
      confidence: 0.98,
      isCustomQuery: false,
    },
  },
  {
    id: 'fullstack-realtime',
    label: '🚀 Full Stack & Real-Time Web',
    iconName: 'Layers',
    description: 'Expertise in React, Node.js, WebSockets, and low-latency interactive applications.',
    query: 'Need a Full Stack MERN engineer experienced with React, Node.js, WebSockets, and Monaco editor.',
    intent: {
      role: 'Full Stack Real-Time Engineer',
      seniority: 'Mid',
      companyStage: 'Growth / Scaleup',
      tone: 'systematic & technical',
      targetStack: ['React', 'Node.js', 'Express', 'WebSockets', 'MongoDB', 'Monaco Editor'],
      keyFocus: ['Sub-50ms live synchronization', 'Clean REST & WebSocket APIs', 'Modern React UX'],
      intentSummary: 'Recruiter prioritizing full-stack web capabilities, distributed real-time events, and solid Node.js architectures.',
      confidence: 0.97,
      isCustomQuery: false,
    },
  },
  {
    id: 'founding-engineer',
    label: '🔥 Founding Engineer (0-to-1)',
    iconName: 'Rocket',
    description: 'Scrappy builder with 2x National Hackathon championships capable of shipping MVPs fast.',
    query: 'Hiring a founding developer who can own the product end-to-end, build fast MVPs, and adapt quickly.',
    intent: {
      role: 'Founding Engineer / 0-to-1 Builder',
      seniority: 'Founding',
      companyStage: 'Early Startup',
      tone: 'scrappy & direct',
      targetStack: ['React', 'Python', 'Node.js', 'FastAPI', 'Firebase', 'Gemini AI'],
      keyFocus: ['Rapid MVP prototyping', 'National hackathon-tested problem solving', 'Full-stack ownership'],
      intentSummary: 'Early-stage startup founder hunting for a pragmatic, high-velocity builder who owns entire features.',
      confidence: 0.99,
      isCustomQuery: false,
    },
  },
  {
    id: 'backend-apis',
    label: '🛡️ Backend & High-Scale APIs',
    iconName: 'Server',
    description: 'Deep focus on async FastAPI, Node.js, SQL/NoSQL schema design, and robust API reliability.',
    query: 'Backend Engineer proficient in Python, Node.js, PostgreSQL/MongoDB, and RESTful architectures.',
    intent: {
      role: 'Backend & Systems Engineer',
      seniority: 'Mid',
      companyStage: 'Enterprise / Big Tech',
      tone: 'systematic & technical',
      targetStack: ['Node.js', 'FastAPI', 'Python', 'PostgreSQL', 'MongoDB', 'RESTful APIs'],
      keyFocus: ['Async backend throughput', 'Relational & vector database models', 'Resilient error recovery'],
      intentSummary: 'Technical hiring manager looking for robust data layers, clean backend contracts, and async performance.',
      confidence: 0.95,
      isCustomQuery: false,
    },
  },
];
