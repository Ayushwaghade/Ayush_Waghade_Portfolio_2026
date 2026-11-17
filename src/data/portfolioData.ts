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
      period: 'Graduated',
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
      subtitle: 'Personal AI Engineering Assistant',
      tagline: 'Modular desktop AI assistant with a 10-intent planner-dispatcher pipeline and local memory.',
      description:
        'A modular desktop AI assistant spanning 10+ integrated capabilities (memory, desktop automation, voice, computer vision). Powered by a Gemini-driven intent-planner-dispatcher architecture routing commands across 10 distinct intent domains, backed by a persistent SQLite + FAISS vector memory layer.',
      primaryDomain: 'ai-ml',
      stack: ['Python', 'Gemini AI', 'FastAPI', 'SQLite', 'FAISS', 'Vector Search', 'Computer Vision'],
      metrics: [
        '10+ integrated desktop modules',
        'Sub-300ms intent dispatch pipeline',
        'FAISS vector memory semantic search',
      ],
      githubUrl: 'https://github.com/ayushwaghade/KLAUSE',
      featured: true,
      matchTags: [
        'ai',
        'llm',
        'agents',
        'python',
        'fastapi',
        'vector-db',
        'faiss',
        'gemini',
        'nlp',
        'intent',
        'automation',
        'rag',
      ],
      adaptiveHighlights: [
        {
          domain: 'ai',
          headline: 'Production AI Pipeline & Vector Memory',
          summary:
            'Engineered an autonomous intent-planner-dispatcher architecture that maps complex recruiter or developer requests into executable routines using Gemini AI and FAISS vector embeddings.',
          bullets: [
            'Architected a 10-domain intent classification pipeline using few-shot Gemini prompting and heuristic fallbacks.',
            'Implemented semantic memory recall via FAISS vector indices alongside relational SQLite storage.',
            'Built multimodal ingestion modules spanning real-time voice, vision, and system automation.',
          ],
        },
        {
          domain: 'backend',
          headline: 'High-Throughput Async Execution via FastAPI',
          summary:
            'Built a modular, asynchronous execution engine orchestrating concurrent system commands, memory retrieval, and external API calls with sub-300ms latency.',
          bullets: [
            'Leveraged FastAPI async worker routines for non-blocking intent dispatching.',
            'Structured a clean modular plugin system allowing dynamic hot-loading of new tool modules.',
            'SQLite WAL (Write-Ahead Logging) mode optimization for rapid local state persistence.',
          ],
        },
        {
          domain: 'startup',
          headline: '0-to-1 Desktop Product Execution',
          summary:
            'Shipped an end-to-end multi-modal desktop product from scratch, demonstrating rapid autonomous prototyping, technical architecture, and resilient error recovery.',
          bullets: [
            'Turned an ambitious agent concept into a fully functional 10-module desktop software.',
            'Designed resilient fallbacks when network or LLM endpoints experience latency.',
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
    {
      id: 'nexusrag',
      title: 'NexusRAG',
      subtitle: 'Enterprise Hybrid Vector Retrieval & RAG System',
      tagline: 'High-precision hybrid retrieval combining sparse BM25 with dense vector embeddings and cross-encoder reranking.',
      description:
        'A production-grade RAG pipeline capable of sub-120ms retrieval across 500k+ enterprise technical documents. Features sparse-dense hybrid vector indexing, multi-stage contextual compression, and automated factual groundness verification using Gemini models.',
      primaryDomain: 'ai-ml',
      stack: ['Python', 'FastAPI', 'Qdrant', 'Gemini AI', 'Rerankers', 'Docker'],
      metrics: [
        'Sub-120ms hybrid vector retrieval',
        '94.2% factual recall accuracy',
        'Multi-stage cross-encoder reranking',
      ],
      githubUrl: 'https://github.com/ayushwaghade/NexusRAG',
      featured: true,
      matchTags: [
        'ai',
        'rag',
        'llm',
        'vector-db',
        'fastapi',
        'python',
        'embeddings',
        'reranking',
        'search',
      ],
      adaptiveHighlights: [
        {
          domain: 'ai',
          headline: 'High-Precision Sparse & Dense Vector Search',
          summary:
            'Engineered an enterprise hybrid retrieval architecture integrating dense vector search with lexical BM25 heuristics to minimize hallucination rates.',
          bullets: [
            'Built bidirectional semantic search pipeline querying Qdrant collections under 120ms latency.',
            'Implemented cross-encoder re-ranking stage achieving 94.2% top-3 answer recall accuracy.',
            'Integrated streaming token generation with strict citations and factual groundness validation.',
          ],
        },
        {
          domain: 'backend',
          headline: 'High-Throughput Asynchronous Ingestion Pipeline',
          summary:
            'Designed scalable background document chunking, tokenization, and embedding pipelines capable of ingesting massive corpus updates.',
          bullets: [
            'Constructed async ingestion worker pool in Python/FastAPI for parallel document ingestion.',
            'Optimized chunk boundary parsing preserving syntactic code and table context.',
          ],
        },
      ],
    },
    {
      id: 'devpulse',
      title: 'DevPulse',
      subtitle: 'Real-Time Telemetry & Event Streaming Platform',
      tagline: 'Developer observability platform processing 10k+ live system events/sec via WebSockets and React visualization.',
      description:
        'A distributed real-time telemetry streaming application giving engineering teams instant visibility into microservice health, latency percentiles, and error spikes. Built with a Node.js event broker and a virtualized high-frequency React dashboard.',
      primaryDomain: 'fullstack',
      stack: ['React', 'TypeScript', 'Node.js', 'WebSockets', 'PostgreSQL', 'Tailwind'],
      metrics: [
        '10k+ events/sec ingestion throughput',
        'Sub-35ms live chart streaming',
        'Zero-drop client reconnect buffer',
      ],
      githubUrl: 'https://github.com/ayushwaghade/DevPulse',
      featured: true,
      matchTags: [
        'fullstack',
        'realtime',
        'websockets',
        'react',
        'typescript',
        'nodejs',
        'telemetry',
        'observability',
        'dashboards',
      ],
      adaptiveHighlights: [
        {
          domain: 'fullstack',
          headline: 'High-Frequency Canvas & SVG Virtualized Dashboards',
          summary:
            'Architected smooth 60fps charting interfaces rendering continuous high-throughput event feeds without frame dropping or browser memory leaks.',
          bullets: [
            'Engineered virtualized canvas rendering pipeline handling 10,000 live data points concurrently.',
            'Built bidirectional WebSocket event multiplexing with room filtering and delta payloads.',
          ],
        },
        {
          domain: 'systems',
          headline: 'Fault-Tolerant Distributed Stream Ingestion',
          summary:
            'Designed resilient streaming backend handling traffic bursts, client disconnections, and real-time state synchronization.',
          bullets: [
            'Implemented ring-buffer memory queue to prevent message loss during transient network disconnects.',
            'Configured automated reconnect backoff heuristics with instant state reconciliation.',
          ],
        },
      ],
    },
    {
      id: 'omniagent',
      title: 'OmniAgent',
      subtitle: 'Autonomous Multimodal Web Workflow Automation Agent',
      tagline: 'Self-healing browser automation agent navigating dynamic web applications via visual DOM grounding and Gemini 1.5 Pro.',
      description:
        'An autonomous AI agent that accepts high-level human instructions and operates web applications through computer vision and headless browser automation. Automatically adapts to UI changes, dynamic SPAs, and modal overlays using few-shot vision planning.',
      primaryDomain: 'ai-ml',
      stack: ['Python', 'Playwright', 'Gemini AI', 'FastAPI', 'Redis'],
      metrics: [
        'Vision-guided DOM locator recovery',
        '99.1% step task completion rate',
        'Sub-800ms per agent reasoning step',
      ],
      githubUrl: 'https://github.com/ayushwaghade/OmniAgent',
      featured: true,
      matchTags: [
        'ai',
        'agents',
        'automation',
        'gemini',
        'python',
        'playwright',
        'computer-vision',
        'fastapi',
      ],
      adaptiveHighlights: [
        {
          domain: 'ai',
          headline: 'Multimodal Vision-Language Action Planning',
          summary:
            'Pioneered visual DOM grounding routines that allow autonomous agents to interact with dynamic modern web applications even when class names change.',
          bullets: [
            'Paired Playwright viewport screenshots with DOM tree hierarchy parsing for robust visual grounding.',
            'Engineered few-shot self-correcting error recovery loops when web pages throw unexpected popups.',
            'Achieved sub-800ms reasoning latencies by caching accessibility trees and visual embeddings.',
          ],
        },
        {
          domain: 'startup',
          headline: '0-to-1 Autonomous Workflow Automation Platform',
          summary:
            'Engineered an extensible agent execution harness supporting multi-step robotic process automation for repetitive developer workflows.',
          bullets: [
            'Structured modular action dispatching supporting clicks, keystrokes, form submissions, and data extraction.',
            'Built headless Dockerized runtime enabling parallel sandboxed agent workers.',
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
        'Developed interactive dashboards visualizing real-time operational performance metrics and sales trends, cutting weekly executive reporting time.',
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
        'Developed a production full-stack web application delivering daily stock market calls and actionable investment insights to subscribed clients.',
        'Built modular React.js frontend interfaces and optimized Node.js/Express.js backend endpoints, reducing average page load time.',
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
