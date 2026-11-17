AYW · Portfolio

- [Concept](#concept)
- [UX Flow](#ux-flow)
- [AI Engine](#ai-engine)
- [Tech Stack](#stack)
- [Architecture](#architecture)
- [Personalized](#personalized)
- [Features](#features)
- [Roadmap](#roadmap)
- [X Factor](#xfactor)

Portfolio Blueprint · 2024

# The Portfolio That Knows Who's Visiting

A complete technical and design blueprint for an AI-adaptive developer portfolio that reorganizes itself in real-time around each recruiter's exact needs.

3 Build Phases

\~4w To Ship

\<1s AI Response

∞ Unique Views

01 — Concept

## One portfolio. Infinite first impressions.

Most portfolios are static documents written for an imaginary average recruiter. This one listens first.

**The core insight:** Every recruiter who visits your portfolio is looking for something slightly different. A startup wants a scrappy builder. Big tech wants deep specialization. An agency wants taste. Right now, every one of them sees the same page — optimized for none of them. This portfolio fixes that.

The page opens with a single text input: *"Tell me what you're looking for."* When the recruiter types — anything from a job title to a full job description they paste in — the AI parses their intent and the portfolio transforms around it in under a second.

Projects reorder by relevance. Descriptions rewrite to highlight what matters to them. The bio shifts tone. The CTA becomes specific. By the time they've read three sentences, they already feel understood. That feeling is what gets you a reply.

02 — User Experience Flow

## The recruiter's journey, step by step

What a recruiter experiences from the moment they click your link to the moment they reach for their phone.

01

The Landing — Minimal, intriguing

Page loads with a single centered prompt. Dark background. Your name. One blinking cursor. No hero image. No skill badge wall. No project grid — yet. The absence of a typical portfolio is itself the hook. It makes them wonder.

\< 2s load timeSSR default view

02

The Prompt — They type what they need

The input accepts anything: a job title, a stack requirement, a full job description pasted in. Even something vague like "looking for someone to build our startup's MVP" is enough. No required format. No dropdowns to click through.

Natural languageNo format required

03

The Analysis — AI parses intent in \<500ms

An Edge Function sends the input to GPT-4o-mini, which extracts: role type, required tech stack, company stage, seniority level, and tone preference. The structured profile comes back as JSON. If a similar query was cached, it's instant — no AI call at all.

Edge FunctionJSON profileKV cache hit = 0ms

04

The Transformation — Portfolio reorganizes live

The page animates into its personalized state. Projects slide into their new order with a smooth Framer Motion layout transition. The bio rewrites itself word by word (streamed). Skills highlight. The whole thing feels alive — like the page is thinking in real time.

Framer MotionStreaming textZero layout shift

05

The Experience — Everything is relevant

The recruiter now reads a portfolio that feels written for them specifically. The AI assistant project is first if they care about AI. The mobile apps are first for a mobile role. Each description emphasizes the aspect that matters most to their context.

Fully personalized

06

The Close — CTA matches their context

The contact section doesn't say "Let's connect." It says something like "Currently open to early-stage AI roles — let's talk about what you're building." The right message to the right recruiter, automatically generated.

Dynamic CTAContext-aware

03 — The AI Engine

## How the personalization actually works

Six distinct systems work together to transform the experience in real time. Each has a specific job.

🧠

Intent Parser

Converts free-form recruiter text into a structured JSON profile: role type, tech stack, company stage, seniority, industry, and tone. This is the input to everything else in the pipeline.

📊

Relevance Scorer

Each project is pre-tagged with metadata (stack, domain, impact type). The scorer computes a match score against the parsed profile and re-ranks the list. Runs entirely client-side — instant, no extra API call.

✍️

Description Rewriter

The top 2–3 projects get their descriptions rewritten by the AI to emphasize the most relevant aspects. Streamed token by token so the recruiter sees the text appearing live — it feels like the page is thinking.

🗣️

Tone Matcher

Detects if the recruiter is from a startup vs. enterprise environment and adjusts the bio and CTA's voice accordingly. Casual and direct for startups. Precise and professional for big tech. Same facts, different packaging.

💾

Response Cache

Common search patterns (e.g., "React developer," "AI/ML engineer") are cached at the edge after the first visitor. Every subsequent similar query gets an instant response — zero AI latency at all.

📡

Analytics Layer

Tracks what recruiter types searched for and which profiles converted to contact. Over time you get a data picture of who's looking for you and what they care about — gold for strategic job hunting.

04 — Tech Stack

## Chosen for speed, simplicity, and credibility

Every tool here has a specific reason for being here. No resume padding — each one solves a real problem this project has.

Frontend

Next.js 14

TypeScript

Tailwind CSS

Framer Motion

React Server Components

AI & Backend

OpenAI GPT-4o-mini

Vercel AI SDK

Vercel Edge Functions

Vercel KV (Cache)

Infrastructure & Analytics

Vercel (Hosting)

Supabase (optional)

PostHog (Analytics)

Why these specific choices

**GPT-4o-mini, not GPT-4o:** Fast enough for \<500ms response, cheap enough for many free visitors, smart enough for intent parsing. No need for a bigger model.\
\
**Edge Functions, not Lambda:** Cold starts are near-zero. The AI call and cache check happen at the network edge, closest to the recruiter's location.\
\
**Framer Motion, not raw CSS:** The layout animation (projects reordering smoothly) is one line of code with Framer Motion's `layout` prop. Without it, that animation is a weekend of work.

05 — System Architecture

## Data flow from input to personalized view

The entire pipeline from recruiter keystroke to personalized experience, in one pass.

┌─ RECRUITER BROWSER ─────────────────────────────────────────┐ │ │ │ INPUT: "Senior fullstack dev, AI startup, React + Python" │ │ │ │ │ ▼ │ │ POST /api/parse-intent (Vercel Edge Function) │ │ │ │ │ ┌─────────┴──────────┐ │ │ ▼ ▼ │ │ KV Cache HIT KV Cache MISS │ │ Return cached JSON Call GPT-4o-mini │ │ instantly Extract structured profile │ │ Store in KV for next time │ │ └─────────┬──────────┘ │ │ ▼ │ │ PROFILE: { role, stack\[\], stage, seniority, tone } │ │ │ │ │ ┌─────────┼──────────────────────────┐ │ │ ▼ ▼ ▼ │ │ Score Rewrite top Rewrite │ │ projects 2–3 descriptions bio + CTA │ │ client-side (AI stream, fast) (AI, brief) │ │ │ │ │ │ │ └────────────┴────────────────────────┘ │ │ ▼ │ │ FRAMER MOTION layout animation → new personalized view │ │ │ └─────────────────────────────────────────────────────────────┘

06 — What Gets Personalized

## Seven elements that transform on demand

Not everything changes — only what matters. The structure stays stable so the recruiter isn't disoriented, just delighted.

📝

Hero Bio

Rewrites to lead with the most relevant role identity

🗂️

Project Order

Most relevant projects bubble to the top instantly

💬

Project Descriptions

Top projects rewritten to highlight matching aspects

⚡

Skills Highlight

Matching skills get visual emphasis; others step back

🎯

CTA Text

Contact section rewritten to match role and company stage

🗣️

Tone & Voice

Casual and direct for startups, precise for enterprise

🏷️

Role-Specific Tags

Contextual labels surface ("Founding Dev," "ML Engineer")

07 — Key Features

## What makes it technically impressive

These aren't just user-facing features — each one demonstrates a specific capability to any technical recruiter who looks at the source code.

⚡ Sub-second AI response

Edge Functions + KV cache means most common recruiter profiles resolve without touching the AI model at all. Cold path target: \<800ms.

🌊 Streaming rewrite

Rewritten descriptions stream token by token using the Vercel AI SDK. The recruiter watches the page "think." It's mesmerizing and proves technical fluency without a word.

🎞️ Zero layout shift

Framer Motion's layout animation system handles project reordering with smooth, physics-based transitions. No jarring jumps. Just feels like magic.

🔗 Shareable state

The search query is serialized into the URL hash. Recruiters can share or bookmark their personalized view, and it loads in that exact state.

🛡️ Graceful fallback

No input? The portfolio shows a sensibly ordered default view. If the AI call fails, the original content stays. Nothing is ever broken for the recruiter.

🔍 SEO-ready

The default view is server-side rendered. Google indexes full content. The AI personalization layer only activates client-side after user input.

📈 Recruiter analytics

PostHog tracks what people search for, how long they stay, and whether they reach out. You'll know exactly what the market thinks you are.

💸 Cheap to run

GPT-4o-mini is 15× cheaper than GPT-4o. With caching, 1,000 portfolio visits cost roughly $0.50 in AI spend. Vercel free tier handles everything else.

08 — Build Roadmap

## Ship in four weeks, in three phases

Phase 1 produces a fully working static portfolio you could send out today. Phase 2 adds the AI magic. Phase 3 makes it unbreakable.

Phase 01

Foundation

Week 1 – 2

Design system: tokens, typography, palette

Write all project content in full

Tag every project with metadata JSON

Build all portfolio sections statically

Responsive layouts, dark mode, animations

Deploy to Vercel, shareable link live

Phase 02

AI Integration

Week 2 – 3

Build the prompt input component

Write intent-parsing Edge Function

Build client-side project scoring engine

Integrate streaming description rewriter

Add Framer Motion layout animations

KV cache for common recruiter profiles

Phase 03

Polish & Ship

Week 4

Error states + loading skeletons

URL state serialization (shareable)

PostHog analytics integration

Lighthouse performance audit (>90)

SEO meta tags + OG image

Custom domain → go live

09 — The X Factor

## Why they'll remember this

There are thousands of portfolio websites. Here's why this one will be talked about in team standup.

01

The portfolio is the proof

You didn't just list "AI integration" on a resume. You built an AI product that solves a real problem for the person reading your resume — while they're reading it. They're experiencing your work while evaluating it. That's impossible to ignore and impossible to fake.

02

It shows product thinking, not just engineering

You identified a friction point (recruiters waste time on irrelevant portfolios), designed a solution, and shipped it. That's exactly the mindset every startup and product company is hunting for. Most developers build what they're told. You solved a problem you noticed.

03

It's a story that spreads on its own

When one recruiter shows this to another — and they will — the story is a single sentence: "I found this portfolio that rearranges itself based on what you're looking for." That sentence gets repeated at hiring team standup, in a Slack channel, over coffee. That's how inbound starts.