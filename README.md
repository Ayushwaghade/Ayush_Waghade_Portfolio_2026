# Ayush Waghade — AI-Adaptive Portfolio (2026)

> **The Portfolio That Knows Who's Visiting.**  
> An AI-adaptive developer portfolio engineered with **Vite**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and a lightweight **Node.js** backend. It dynamically reorganizes itself in real-time around each recruiter's exact needs.

---

## ⚡ Key Highlights & Architecture

1. **Sub-20ms Real-Time Intent Re-ranking:**
   - Evaluates free-form recruiter queries, tech stack requirements, or entire pasted Job Descriptions.
   - Re-scores and sorts projects in real time using smooth Framer Motion layout animations.
2. **Streaming Adaptive Executive Summary:**
   - Dynamically re-frames Ayush's background (2x National Hackathon Champion, B.E. IT 8.48 CGPA) according to the target role (Founding Engineer, AI / ML Engineer, Full-Stack Developer, Systems Architect).
3. **Interactive Recruiter Presets (1-Click Chips):**
   - `⚡ AI & Multi-Agent Systems`
   - `🚀 Full Stack & Real-Time Web`
   - `🔥 Founding Engineer (0-to-1)`
   - `🛡️ Backend & High-Scale APIs`
4. **"Inspect AI Reasoning" Terminal Drawer:**
   - Technical recruiters and hiring managers can open the inspector drawer to view parsed intent JSON, match scores, latency breakdown, and engine metrics.
5. **URL Query Serialization (`?q=...`):**
   - Any tailored view is 100% shareable and bookmarkable.
6. **Zero-Failure Hybrid Engine:**
   - High-performance local deterministic fallback ensures the portfolio can **never** crash or hang, even without an internet connection or API key.
   - Seamless support for **Google Gemini API** or **OpenAI API** via `.env`.

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment (Optional)
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
*(Optional: Add `GEMINI_API_KEY` or `OPENAI_API_KEY`. If left empty, the built-in deterministic heuristic engine operates at 0ms latency!)*

### 3. Run Development Server
```bash
npm run dev
```
- **Frontend (Vite):** http://localhost:5173
- **Backend (Node/Express):** http://localhost:5000

---

## 📂 Project Structure

```
Portfolio_2026/
├── server/                    # Node.js backend
│   ├── src/
│   │   ├── index.ts           # Express server, CORS & SSE streaming
│   │   ├── ai.ts              # Gemini/OpenAI API + deterministic parser
│   │   └── types.ts           # Server-side TypeScript interfaces
│   └── tsconfig.json
├── src/                       # Vite + React frontend
│   ├── components/
│   │   ├── Header.tsx         # Navbar with live adaptivity status & links
│   │   ├── HeroPrompt.tsx     # Centered prompt, persona chips & JD paste
│   │   ├── BioSection.tsx     # Streaming adaptive bio & credentials
│   │   ├── ProjectsGrid.tsx   # Framer Motion physics-based re-ranking
│   │   ├── ProjectCard.tsx    # Relevance badges, dynamic highlights & metrics
│   │   ├── SkillsMatrix.tsx   # Adaptive skills spotlighting
│   │   ├── ExperienceSection.tsx # Verified internship track record
│   │   ├── AchievementsSection.tsx # 2x National Hackathon championships
│   │   ├── DynamicCTA.tsx     # Context-aware contact section
│   │   └── AIReasoningDrawer.tsx # Recruiter inspection terminal
│   ├── data/
│   │   ├── portfolioData.ts   # Ayush's verified resume data & metrics
│   │   └── personas.ts        # Instant recruiter presets
│   ├── lib/
│   │   ├── adaptiveEngine.ts  # Client-side scoring, URL sync & heuristics
│   │   └── api.ts             # Backend communication & typewriter streamer
│   ├── types/
│   │   └── portfolio.ts       # Shared data models
│   ├── App.tsx                # Master app layout & state orchestration
│   ├── index.css              # Custom styling, glow borders & dark theme
│   └── main.tsx
├── package.json
└── vite.config.ts
```

---

## 🛠️ Tech Stack

- **Frontend:** Vite, React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons
- **Backend:** Node.js, Express, CORS, dotenv, tsx
- **Verified Experience:** KLAUSE AI Assistant, CodeInterview Live Platform, AgroHelp ML, Fireblaze AI School, Chullu Bhar Venture, Microspectra
