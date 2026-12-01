import { ProfileData } from '../types/portfolio';

export const portfolioData: ProfileData = {
  name: 'Ayush Waghade',
  initials: 'AYW',
  title: 'Full Stack Developer • Machine Learning • AI Integration',
  email: 'ayushwaghade7@gmail.com',
  phone: '+91 9322152765',
  location: 'Maharashtra, India',
  github: 'https://github.com/ayushwaghade',
  linkedin: 'https://www.linkedin.com/in/ayush-waghade-52271517a/',
  defaultBio:
    'Full Stack Developer specializing in the MERN stack, Machine Learning, and RESTful APIs, building scalable applications with React, Node.js, and FastAPI. 2x National Hackathon Champion with a passion for multi-agent systems, real-time WebSockets, and developer tooling.',
  
  education: [
    {
      degree: 'B.E. in Information Technology',
      institution: 'Prof. Ram Meghe Institute of Technology and Research, Badnera',
      score: 'CGPA: 8.48',
      period: '2023 – 2026',
    },
    {
      degree: 'Diploma in Computer Engineering',
      institution: 'Government Polytechnic, Khamgaon',
      score: '84.46%',
      period: '2020 – 2023',
    },
  ],

  certifications: [
    {
      title: 'Database Management System',
      issuer: 'NPTEL — IIT Certified',
    },
    {
      title: 'Programming in Java',
      issuer: 'NPTEL — IIT Certified',
    },
  ],

  achievements: [
    {
      title: '2x Champion — INNOVO SSGMCE',
      event: '24-hr National Hackathon, SSGMCE Shegaon',
      year: '2024 & 2025',
      description: 'Secured back-to-back 1st Place across consecutive years competing against 100+ national developer teams.',
      badge: 'National 1st Place',
    },
    {
      title: '1st Place — TechKruti 2k25',
      event: '8-hr Hackathon, TGPCET Nagpur',
      year: '2025',
      description: 'Awarded 1st place among 50+ engineering teams for building an end-to-end production-ready MVP under 8 hours.',
      badge: '1st Place',
    },
  ],

  skills: [
    {
      name: 'Languages',
      skills: [
        { name: 'Python', level: 'Advanced', tags: ['backend', 'ai', 'data', 'fastapi'] },
        { name: 'JavaScript / TypeScript', level: 'Advanced', tags: ['frontend', 'fullstack', 'react', 'node'] },
        { name: 'Java', level: 'Proficient', tags: ['backend', 'systems', 'oop', 'jdbc'] },
        { name: 'SQL', level: 'Proficient', tags: ['database', 'data', 'backend'] },
      ],
    },
    {
      name: 'Frontend & UI',
      skills: [
        { name: 'React.js', level: 'Advanced', tags: ['frontend', 'ui', 'fullstack', 'spa'] },
        { name: 'Tailwind CSS', level: 'Advanced', tags: ['frontend', 'styling', 'responsive'] },
        { name: 'Monaco Editor', level: 'Intermediate', tags: ['frontend', 'devtools', 'editor'] },
        { name: 'HTML5 & CSS3', level: 'Advanced', tags: ['frontend', 'web-standards'] },
      ],
    },
    {
      name: 'Backend & APIs',
      skills: [
        { name: 'Node.js', level: 'Advanced', tags: ['backend', 'javascript', 'runtime'] },
        { name: 'Express.js', level: 'Advanced', tags: ['backend', 'rest', 'api'] },
        { name: 'FastAPI', level: 'Proficient', tags: ['backend', 'python', 'async', 'ai'] },
        { name: 'RESTful APIs', level: 'Advanced', tags: ['backend', 'architecture', 'integration'] },
        { name: 'WebSockets', level: 'Proficient', tags: ['realtime', 'fullstack', 'collaboration'] },
      ],
    },
    {
      name: 'Machine Learning & AI',
      skills: [
        { name: 'Gemini AI API', level: 'Advanced', tags: ['ai', 'llm', 'generative-ai', 'prompt-eng'] },
        { name: 'FAISS (Vector Search)', level: 'Proficient', tags: ['ai', 'vector-db', 'rag', 'embeddings'] },
        { name: 'Scikit-learn', level: 'Proficient', tags: ['ml', 'data-science', 'python'] },
        { name: 'NumPy & Pandas', level: 'Advanced', tags: ['data-science', 'python', 'analytics'] },
        { name: 'Intent Pipeline Design', level: 'Advanced', tags: ['ai', 'agents', 'architecture'] },
      ],
    },
    {
      name: 'Databases & Cloud',
      skills: [
        { name: 'MongoDB', level: 'Proficient', tags: ['database', 'nosql', 'mern'] },
        { name: 'PostgreSQL & MySQL', level: 'Proficient', tags: ['database', 'relational', 'sql'] },
        { name: 'SQLite', level: 'Proficient', tags: ['database', 'embedded', 'fastapi'] },
        { name: 'Firebase', level: 'Proficient', tags: ['cloud', 'realtime', 'baas'] },
        { name: 'AWS Basics', level: 'Familiar', tags: ['cloud', 'devops'] },
      ],
    },
    {
      name: 'Tools & DevOps',
      skills: [
        { name: 'Git & GitHub', level: 'Advanced', tags: ['vcs', 'workflow', 'collaboration'] },
        { name: 'Postman', level: 'Advanced', tags: ['testing', 'api', 'devtools'] },
        { name: 'Linux / Bash', level: 'Proficient', tags: ['os', 'deployment', 'systems'] },
        { name: 'VS Code', level: 'Advanced', tags: ['devtools', 'tooling'] },
      ],
    },
  ],

  projects: [
    {
      id: 'klause',
      title: 'KLAUSE',
      subtitle: 'Autonomous Full-Stack AI Desktop Agent',
      tagline:
        'A multi-model ReAct agent that executes browser, terminal, file, and OS-level desktop tasks via a real-time React and FastAPI interface.',
      description:
        'KLAUSE solves the gap between chat-only LLMs and real workstation automation for developers and power users. A FastAPI backend runs a 10-step ReAct loop with deterministic fast-paths, multi-turn continuation state, and a thread-safe Gemini/Nemotron failover ladder, paired with a React, TypeScript, and Three.js control dashboard.',
      primaryDomain: 'ai-ml',
      stack: [
        'Python',
        'FastAPI',
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Three.js',
        'Google Gemini',
        'NVIDIA Nemotron',
        'ChromaDB',
        'SQLite',
      ],
      metrics: [
        '21 modular tool suites covering browser, terminal, filesystem, scheduler, and OS desktop automation',
        '26 automated pytest suites covering fast-path routing, continuation state, and scheduler sync',
        '10-step ReAct execution budget per turn with persisted cross-turn state and automatic 429/503 model failover',
      ],
      githubUrl: 'https://github.com/Ayushwaghade/KLAUSE',
      featured: true,
      matchTags: [
        'python',
        'fastapi',
        'react',
        'typescript',
        'websockets',
        'ai-agents',
        'react-loop',
        'gemini',
        'chromadb',
        'rag',
        'automation',
      ],
      adaptiveHighlights: [
        {
          domain: 'ai',
          headline: 'Fault-Tolerant Multi-Model Routing & ReAct Loop',
          summary:
            'Routes requests across Google Gemini and NVIDIA Nemotron based on task complexity while preserving tool-call research across turn continuations.',
          bullets: [
            'Implemented ModelCooldownManager in app/core/model_ladder.py with thread-safe per-model cooldowns (300s on 429 quota, 600s on 503/504, 21600s on 404/403) and cached genai.Client connection reuse.',
            'Built a 10-step ReAct loop with deterministic fast-path bypasses (SHORTCUT_SAFE) and disk-persisted continuation state so multi-turn tasks retain prior observations and model selection.',
          ],
        },
        {
          domain: 'fullstack',
          headline: 'Real-Time WebSocket Dashboard & Task Automation',
          summary:
            'Pairs a FastAPI + APScheduler backend with a React, TypeScript, Zustand, and Three.js frontend for live agent telemetry and cron task management.',
          bullets: [
            'Synchronized APScheduler cron jobs with a SQLite-backed Kanban task board, supporting natural-language schedule presets and live execution triggers.',
            'Integrated ChromaDB semantic memory (RAG) alongside SQLite conversation history and a 3D Three.js visualizer in the React UI.',
          ],
        },
      ],
    },
    {
      id: 'industrialverse-ai',
      title: 'IndustrialVerse AI',
      subtitle: 'Predictive Maintenance & 3D Digital Twin',
      tagline: 'Full-stack predictive maintenance platform combining spec-grounded telemetry parsing, ChromaDB RAG, a 4-stage sequential LLM pipeline, deterministic wear physics, and interactive Three.js 3D digital twins.',
      description:
        'Solves reactive industrial downtime and disconnected diagnostic alerts for plant engineers and maintenance teams. Built with a Next.js 16 + Three.js frontend and a FastAPI backend that compares CSV/JSON/PDF sensor logs against rated specs, runs Weibull degradation physics, and chains four LLM agents grounded by ChromaDB vector retrieval.',
      primaryDomain: 'ai-ml',
      stack: [
        'Next.js',
        'React',
        'TypeScript',
        'Three.js',
        'FastAPI',
        'Python',
        'SQLAlchemy',
        'SQLite',
        'ChromaDB',
        'LangChain',
      ],
      metrics: [
        'Indexes 601 vector embeddings across 3 ChromaDB collections (dataset_logs, hitl_corrections, machine_logs)',
        'Calibrated across 10 industrial machine types with 3-stage sensor key matching for CSV, JSON, and PDF logs',
        '4-stage chained diagnostic pipeline paired with a deterministic 7–180 day Weibull physics wear simulation',
      ],
      githubUrl: 'https://github.com/Ayushwaghade/IndustrialVerse_AI',
      featured: true,
      matchTags: [
        'python',
        'fastapi',
        'nextjs',
        'react',
        'typescript',
        'threejs',
        'webgl',
        'rag',
        'chromadb',
        'langchain',
        'llm',
        'multi-agent',
        'sqlite',
        'sqlalchemy',
        'websockets',
        'predictive-maintenance',
        'digital-twin',
      ],
      adaptiveHighlights: [
        {
          domain: 'ai',
          headline: 'Chained 4-Stage Diagnostic Pipeline with HITL Vector RAG',
          summary:
            'Orchestrates four sequential LLM stages (Failure Prediction -> Root Cause Analysis -> Maintenance Planning -> Cost Modeling) grounded in ChromaDB similarity search and operator feedback.',
          bullets: [
            'Queries two ChromaDB collections (hitl_corrections first, then dataset_logs filtered by machine_type) via GoogleGenerativeAIEmbeddings in vector_service.py.',
            'Passes structured JSON outputs from each upstream stage into downstream prompts in pipeline_service.py with temperature=0.1 and deterministic schema fallbacks.',
          ],
        },
        {
          domain: 'fullstack',
          headline: 'Telemetry Ingestion, Spec Comparator & 3D WebGL Twin',
          summary:
            'Connects multi-format log ingestion and a FastAPI/SQLAlchemy backend to an interactive Three.js digital twin that maps component risk scores onto 3D meshes.',
          bullets: [
            'Implements 3-stage sensor matching (exact -> unit-suffix stripped -> substring alias) in spec_comparator_service.py to score health (12.0–98.0) without crashing on mismatched headers.',
            'Renders parametric pump, motor, turbine, and generic assemblies in MachineViewer3D.tsx using @react-three/fiber with dynamic risk-colored materials and HTML spatial annotations.',
          ],
        },
        {
          domain: 'backend',
          headline: 'Deterministic Physics Engine & Multi-Tenant FastAPI Gateway',
          summary:
            'Separates numerical wear forecasting from LLM inference while persisting machine specs, log sessions, and operator corrections in SQLite.',
          bullets: [
            'Computes 7–180 day degradation curves in physics_engine.py using a power-law wear progression (exponent 1.35) and sinusoidal diurnal variance without LLM calls.',
            'Persists User, Machine (JSON rated_parameters), and LogSession records via SQLAlchemy ORM with CORS middleware and modular FastAPI routers.',
          ],
        },
      ],
    },
    {
      id: 'wearwise',
      title: 'WearWise',
      subtitle: 'Budget-Aware AI Outfit Stylist',
      tagline: 'Generates complete, budget-enforced outfits from real e-commerce inventory using a two-pass Gemini pipeline and a self-growing MongoDB cache.',
      description:
        'WearWise solves the problem of assembling cohesive multi-piece outfits (topwear, bottomwear, footwear, accessories) under a strict INR budget ceiling. Built for shoppers who want styled looks backed by real product links and pricing, it pairs a React/TypeScript frontend with an Express backend, a two-pass Google Gemini styling engine, and a 3-tier slug-cached MongoDB + live Myntra scraper pipeline.',
      primaryDomain: 'fullstack',
      stack: [
        'TypeScript',
        'React',
        'Vite',
        'Tailwind CSS',
        'Zustand',
        'TanStack Query',
        'Node.js',
        'Express',
        'MongoDB',
        'Mongoose',
        'Google Gemini (@google/genai)',
      ],
      metrics: [
        'Self-growing MongoDB catalog seeded with 6,133 unique products across 90 search slugs (90/90 queries succeeded in seedDatabase.js)',
        '3-tier product retrieval checking slug-indexed MongoDB cache before a 3s-timeout live Myntra scrape and local text fallback',
        'Two-pass AI workflow supporting outfit generation, conversational chat refinement, seasonal color filtering, and slot-locked playground completion',
      ],
      githubUrl: 'https://github.com/Shejal-Jibhakate/WearWise',
      featured: true,
      matchTags: [
        'typescript',
        'react',
        'nodejs',
        'express',
        'mongodb',
        'mongoose',
        'gemini',
        'llm',
        'zustand',
        'tailwindcss',
        'fullstack',
      ],
      adaptiveHighlights: [
        {
          domain: 'fullstack',
          headline: '3-Tier Self-Growing Catalog & Proxy Architecture',
          summary:
            'Designed a decoupled React + Express system that eliminates cloud scraping blocks and image CORS issues while keeping product data fresh.',
          bullets: [
            'Implemented a 3-tier lookup in services/styleEngine.js that checks slug-indexed MongoDB records first, falls back to a 3s-timeout live Myntra scrape with fire-and-forget bulkWrite upserts on productUrl, and degrades to local text/JSON fallback.',
            'Built a backend /api/image-proxy endpoint alongside Zustand state management, TanStack Query caching, and user-namespaced localStorage persistence for saved outfits.',
          ],
        },
        {
          domain: 'ai',
          headline: 'Two-Pass Grounded Gemini Outfit Assembly',
          summary:
            'Replaced unconstrained LLM product hallucination with a two-pass Gemini pipeline grounded against deduplicated catalog candidates.',
          bullets: [
            'Pass 1 (generateAISearchQueries) translates gender, occasion, mood, color, and budget into targeted category search slugs; Pass 2 selects outfits from a compact token-efficient catalog ID map.',
            'Enforces brand diversity via deduplicateBrands (capped per brand/category), injects seasonal color, body-shape, and fabric constraints, and post-filters hydrated outfits against the INR budget.',
          ],
        },
      ],
    },
    {
      id: 'telestore',
      title: 'TeleStore',
      subtitle: 'Encrypted Cloud Storage Over Telegram MTProto',
      tagline:
        'A Google Drive–style cloud storage platform that chunks, encrypts, and stores files on Telegram MTProto with HTTP Range streaming and LRU caching.',
      description:
        "TeleStore eliminates traditional cloud object-storage costs by using Telegram's MTProto API as a chunked blob store backed by MongoDB metadata. Built for users seeking self-hosted, encrypted file management, it pairs a React/TypeScript Drive interface with an Express backend supporting resumable uploads, AES-256-GCM chunk encryption, and buffered video streaming.",
      primaryDomain: 'fullstack',
      stack: [
        'React',
        'TypeScript',
        'Node.js',
        'Express',
        'MongoDB',
        'Telegram MTProto',
      ],
      metrics: [
        'Adaptive chunking: 5MB chunks for video Range seeking, 50MB chunks for general files',
        'Bounded 150MB in-memory LRU chunk cache with in-flight download deduplication',
        'AES-256-GCM per-chunk encryption with 12-byte random IVs and 16-byte auth tags',
      ],
      githubUrl: 'https://github.com/Ayushwaghade/TeleStore',
      featured: true,
      matchTags: [
        'typescript',
        'react',
        'nodejs',
        'express',
        'mongodb',
        'mongoose',
        'mtproto',
        'encryption',
        'streaming',
        'caching',
        'jwt',
        'tailwind',
      ],
      adaptiveHighlights: [
        {
          domain: 'fullstack',
          headline: 'Resumable Drive UI with Streaming Media Previews',
          summary:
            'Built a full-featured Drive workspace in React and TypeScript backed by a REST API for uploads, folder hierarchies, sharing, and trash recovery.',
          bullets: [
            'Implemented chunked, resumable uploads tracked via UploadSession models with client-side streaming SHA-256 checksums.',
            'Added image prefetching, HTML5 video Range streaming, public share links, and a UI network-throttle selector (Fast 3G, Slow 3G, 2G, Offline) to compare cache hits vs. misses.',
          ],
        },
        {
          domain: 'backend',
          headline: 'Encrypted Chunk Pipeline & Scheduled Lifecycle Management',
          summary:
            'Engineered an Express and MongoDB backend that orchestrates chunk encryption, MTProto storage, audit logging, and automated cleanup.',
          bullets: [
            'Encrypted every file chunk server-side with AES-256-GCM before dispatching to Telegram MTProto, storing only chunk references, IVs, and metadata in MongoDB.',
            'Built per-file activity audit logging (FileActivity) and a scheduled background purge service that permanently deletes expired Trash chunks after 30 days.',
          ],
        },
        {
          domain: 'systems',
          headline: 'HTTP Range Streaming with Bounded LRU Caching',
          summary:
            'Designed a memory-bounded chunk cache and prefetching layer to serve byte-range video requests without overwhelming Telegram or host RAM.',
          bullets: [
            'Capped the shared LRU ChunkCache at 150MB (safe for 512MB server instances) with automatic oldest-entry eviction and in-progress promise deduplication.',
            'Triggered background next-chunk prefetching during video playback and scoped artificial bandwidth-throttling delays strictly to cache misses.',
          ],
        },
      ],
    },
    {
      id: 'codeinterview',
      title: 'CodeInterview',
      subtitle: 'Real-Time Collaborative Code Assessment Platform',
      tagline: 'Multi-party live IDE with Monaco Editor, WebSockets sync, and AI-generated proctoring & test drivers.',
      description:
        'A full-stack collaborative technical assessment environment featuring Monaco Editor, sub-50ms multi-party code synchronization via WebSockets, an automated browser proctoring engine, and Gemini-generated coding problems complete with dynamic test cases.',
      primaryDomain: 'fullstack',
      stack: ['React', 'Node.js', 'Express', 'WebSockets', 'MongoDB', 'Monaco Editor', 'Gemini AI'],
      metrics: [
        'Sub-50ms live cursor & code sync',
        'Multi-language Monaco execution support',
        'Dynamic AI unit test generation',
      ],
      githubUrl: 'https://github.com/ayushwaghade/CodeInterview',
      featured: true,
      matchTags: [
        'fullstack',
        'react',
        'nodejs',
        'websockets',
        'mongodb',
        'express',
        'realtime',
        'collaboration',
        'monaco',
        'systems',
        'javascript',
      ],
      adaptiveHighlights: [
        {
          domain: 'fullstack',
          headline: 'Low-Latency Collaborative Engineering',
          summary:
            'Engineered a distributed collaborative workspace combining Monaco Editor with bidirectional WebSocket channels for real-time cursor tracking and conflict-free code sync.',
          bullets: [
            'Designed low-overhead WebSocket payloads enabling multi-user live code synchronization under 50ms.',
            'Integrated Monaco Editor with multi-theme support, syntax highlighting, and virtualized buffer updates.',
            'Built complete REST + WebSocket backend in Node.js/Express backed by MongoDB state storage.',
          ],
        },
        {
          domain: 'ai',
          headline: 'Autonomous Problem & Test Case Generation',
          summary:
            'Integrated Gemini AI into the assessment pipeline to generate tailored algorithmic challenges and custom test fixtures tailored to candidate skill levels.',
          bullets: [
            'Programmed prompt templates producing rigorous test cases, hidden edge tests, and time complexity rubrics.',
            'Automated candidate code verification against dynamic runtime test suites.',
          ],
        },
        {
          domain: 'systems',
          headline: 'Resilient Real-Time Event Architecture',
          summary:
            'Architected scalable WebSocket room management with automatic reconnect logic, event debouncing, and state reconciliation.',
          bullets: [
            'Isolated room namespaces preventing cross-interview event pollution.',
            'Engineered browser proctoring heuristics to monitor focus events and tab switching.',
          ],
        },
      ],
    },
    {
      id: 'agrohelp',
      title: 'AgroHelp',
      subtitle: 'AI-Driven AgriTech Disease Diagnosis Platform',
      tagline: 'Computer vision platform diagnosing crop pathologies from leaf imagery with real-time field data sync.',
      description:
        'An AI-driven platform for farmers that detects crop leaf diseases directly from images using a custom ML classification model. Integrates Firebase for real-time field synchronization across a full-stack React and Node.js/Express service architecture.',
      primaryDomain: 'ai-ml',
      stack: ['Python', 'Machine Learning', 'React.js', 'Node.js', 'Firebase', 'REST APIs'],
      metrics: [
        'Automated leaf pathology classification',
        'Real-time farmer reports sync via Firebase',
        'End-to-end ML model to web API pipeline',
      ],
      githubUrl: 'https://github.com/ayushwaghade/AgroHelp',
      featured: true,
      matchTags: [
        'machine-learning',
        'python',
        'computer-vision',
        'react',
        'nodejs',
        'firebase',
        'rest-api',
        'data-science',
        'scikit-learn',
      ],
      adaptiveHighlights: [
        {
          domain: 'ai',
          headline: 'Applied Computer Vision for Real-World Impact',
          summary:
            'Trained and deployed a computer vision classification model identifying crop leaf diseases from raw camera inputs to assist agricultural field workers.',
          bullets: [
            'Preprocessed agricultural image datasets with augmentation and normalization techniques in Python.',
            'Engineered REST inference endpoints connecting client image uploads to the ML inference model.',
          ],
        },
        {
          domain: 'fullstack',
          headline: 'Full-Stack Mobile-Friendly Web Client & Realtime Sync',
          summary:
            'Designed an intuitive, high-contrast React UI optimized for field workers, synchronized instantly via Firebase realtime database.',
          bullets: [
            'Implemented instant client-side photo previews and async upload state handling.',
            'Leveraged Firebase Realtime DB for distributed disease report synchronization across regional centers.',
          ],
        },
      ],
    },
  ],

  experience: [
    {
      id: 'fireblaze',
      role: 'Machine Learning Intern',
      company: 'Fireblaze AI School Pvt Ltd',
      period: 'Jun – Nov 2025',
      location: 'Nagpur, India',
      bullets: [
        'Built AI-powered admin modules including a call log tracking system for 50+ employees, eliminating manual call-logging overhead.',
        'Developed interactive dashboards visualizing real-time operational performance metrics and sales trends, cutting weekly executive reporting time by ~5 hrs/week.',
        'Collaborated with senior engineers on data preprocessing pipelines and model evaluation workflows using Python, NumPy, and Pandas.',
      ],
      skills: ['Python', 'Machine Learning', 'NumPy', 'Pandas', 'Data Dashboards', 'AI Automation'],
      domains: ['ai-ml', 'data', 'backend'],
    },
    {
      id: 'chullubhar',
      role: 'Full Stack Developer Intern',
      company: 'Chullu Bhar Venture LLP',
      period: 'Mar – Apr 2025',
      location: 'Remote',
      bullets: [
        'Developed a production full-stack web application delivering daily stock market calls and actionable investment insights, serving 200+ daily subscribed retail clients.',
        'Built modular React.js frontend interfaces and optimized Node.js/Express.js backend endpoints, reducing average page load time by 40%.',
        'Integrated real-time financial updates and dynamic subscription filters with clean RESTful API contracts.',
      ],
      skills: ['React.js', 'Node.js', 'Express.js', 'REST APIs', 'State Management', 'Full Stack'],
      domains: ['fullstack', 'frontend', 'backend', 'fintech'],
    },
    {
      id: 'microspectra',
      role: 'Web Development Intern',
      company: 'Microspectra Software Technologies Pvt Ltd',
      period: 'Aug – Sep 2022',
      location: 'Amravati, India',
      bullets: [
        'Developed and enhanced responsive web interfaces with HTML5, CSS3, and JavaScript, ensuring cross-browser compatibility.',
        'Collaborated on client UI requirements, optimizing asset payloads and core web vitals for customer-facing websites.',
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript', 'UI Quality', 'Cross-Browser Testing'],
      domains: ['frontend', 'web'],
    },
  ],
};
