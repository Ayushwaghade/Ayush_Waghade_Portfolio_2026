import React, { useState } from 'react';
import { ArrowRight, Code2, Network, ShieldCheck } from 'lucide-react';

interface ArchitectureSystem {
  id: string;
  name: string;
  subtitle: string;
  badge: string;
  latency: string;
  flowSteps: { step: string; title: string; desc: string; tech: string }[];
  codeSnippet: { language: string; filename: string; code: string };
  tradeoffs: { decision: string; rationale: string; alternative: string }[];
}

const SYSTEMS: ArchitectureSystem[] = [
  {
    id: 'klause',
    name: 'KLAUSE',
    subtitle: 'ReAct Agent & Model Failover Pipeline',
    badge: 'AI & Intent Systems',
    latency: '30s client timeout, 10-step loop budget',
    flowSteps: [
      {
        step: '01',
        title: 'Fast-Path & Complexity Routing',
        desc: 'Checks deterministic shortcuts before loading full context; otherwise classifies complexity and selects Gemini (fast) or Nemotron (complex), preserving provider state on continuations.',
        tech: 'Python / Brain',
      },
      {
        step: '02',
        title: 'Scoped Context & Tool Filtering',
        desc: 'Loads active rules, desktop telemetry, last 15 SQLite turns, up to 8 ChromaDB RAG memories, and filters only relevant tool groups into the prompt.',
        tech: 'SQLite / ChromaDB',
      },
      {
        step: '03',
        title: 'Model Ladder Execution',
        desc: 'Calls the preferred model via a cached client; on 429, 503/504, or 404/403 errors, cools the failing model and cascades to the next healthy tier candidate.',
        tech: 'Google GenAI / OpenAI SDK',
      },
      {
        step: '04',
        title: 'Tool Dispatch & UI Streaming',
        desc: 'Validates structured JSON actions against AgentAction, executes browser, terminal, or OS macro tools, and streams step thoughts and observations to the frontend.',
        tech: 'FastAPI / WebSockets',
      },
    ],
    codeSnippet: {
      language: 'python',
      filename: 'app/core/model_ladder.py',
      code: `models_to_try = cooldown_manager.get_active_ladder(tier, preferred_model=preferred_model)
last_err: Optional[Exception] = None

for model in models_to_try:
    try:
        kwargs: dict[str, Any] = {"model": model, "contents": contents}
        if config is not None:
            kwargs["config"] = config
        return client.models.generate_content(**kwargs)
    except Exception as e:
        err_str = str(e)
        last_err = e
        if is_quota_error(err_str):
            cooldown_manager.cool(model, COOLDOWN_QUOTA, "429 Quota Exhausted")
        elif is_unavailable_error(err_str):
            cooldown_manager.cool(model, COOLDOWN_UNAVAILABLE, "503/504 Service Unavailable")
        elif is_gone_error(err_str):
            cooldown_manager.cool(model, COOLDOWN_GONE, "404/403 Model Unavailable")`,
    },
    tradeoffs: [
      {
        decision: 'Cross-model ladder failover instead of exponential backoff on a single model',
        rationale:
          'Google AI Studio enforces quotas per model family, so cascading immediately to an uncooled sibling model avoids waiting out multi-minute 429 windows.',
        alternative:
          'Single-model exponential backoff retries, which stall user requests until the rate-limit window resets.',
      },
      {
        decision: 'Scoped ~4k–14k token prompts for Gemini vs. full codebase injection for Nemotron',
        rationale:
          'Omitting raw codebase dumps on Gemini keeps ReAct step latency low and avoids unnecessary token consumption, reserving full-repo context for complex Nemotron turns.',
        alternative:
          'Sending the full repository on every ReAct step, which increases latency and risks exhausting free-tier token-per-minute limits.',
      },
    ],
  },
  {
    id: 'industrialverse-ai',
    name: 'IndustrialVerse AI',
    subtitle: 'Sequential Multi-Agent & Physics-Grounded Digital Twin',
    badge: 'AI & Digital Twin Systems',
    latency: '4-stage chained LLM + deterministic physics engine',
    flowSteps: [
      {
        step: '01',
        title: 'Log Parsing & Spec Evaluation',
        desc: 'Extracts sensor metrics from CSV, JSON, or PDF logs and evaluates floor/ceiling breaches against rated machine parameters to compute a 12–98 health score.',
        tech: 'Pandas / PyMuPDF / spec_comparator_service.py',
      },
      {
        step: '02',
        title: 'Dynamic RAG Context Retrieval',
        desc: 'Builds a semantic query from flagged WARNING/CRITICAL parameters and retrieves prior HITL operator corrections and historical failure records.',
        tech: 'ChromaDB / LangChain / Gemini Embeddings',
      },
      {
        step: '03',
        title: '4-Stage Chained AI Pipeline',
        desc: 'Executes Failure Prediction, Root Cause Analysis, Maintenance Planning, and Cost Modeling sequentially so each stage inherits the upstream JSON verdict.',
        tech: 'FastAPI / Gemini & NVIDIA NIM / pipeline_service.py',
      },
      {
        step: '04',
        title: 'Weibull Physics & 3D Twin Sync',
        desc: 'Projects 7–180 day sensor drift and threshold breach milestones deterministically while mapping component risk scores onto interactive WebGL meshes.',
        tech: 'Python Physics Engine / Three.js / React Three Fiber',
      },
    ],
    codeSnippet: {
      language: 'python',
      filename: 'backend/services/pipeline_service.py',
      code: `readings_text = _format_readings_prompt_section(annotated_readings, machine.rated_parameters)
rag_query = build_dynamic_rag_query(machine.machine_type, annotated_readings)
rag_context = query_rag_context(rag_query, machine_type=machine.machine_type, n_results=3)

failure_output = run_stage_failure(machine_info, readings_text, rag_context, log_text, provider=active_provider)
failure_output["health_score"] = health_score
failure_output["model_used"] = model_label

rca_output = run_stage_root_cause(machine_info, readings_text, rag_context, failure_output, log_text=log_text, provider=active_provider)
rca_output["model_used"] = model_label

maintenance_output = run_stage_maintenance(machine_info, rca_output, provider=active_provider)
maintenance_output["model_used"] = model_label

cost_output = run_stage_cost(machine_info, maintenance_output, failure_output, provider=active_provider)
cost_output["model_used"] = model_label`,
    },
    tradeoffs: [
      {
        decision: 'Sequential 4-stage chained LLM pipeline over a single monolithic prompt or independent parallel agents',
        rationale: 'Injecting Stage 1 failure modes into Stage 2 RCA, then into Stage 3 maintenance tasks and Stage 4 downtime costs keeps every tab logically consistent.',
        alternative: 'Single-shot or parallel independent prompts, which often produce mismatched failure modes, repair steps, and cost estimates.',
      },
      {
        decision: 'Deterministic Python Weibull wear engine over LLM-generated multi-day telemetry forecasts',
        rationale: 'Produces repeatable 7–180 day degradation curves and exact threshold-breach milestones locally with zero LLM token usage.',
        alternative: 'Generating daily sensor arrays via an LLM, which is slower, non-deterministic, and expensive at 30–180 day horizons.',
      },
    ],
  },
  {
    id: 'wearwise',
    name: 'WearWise',
    subtitle: 'Two-Pass Gemini Stylist & 3-Tier Self-Growing Cache',
    badge: 'Full-Stack AI & Data Pipeline',
    latency: '3s live-scrape timeout with slug-indexed MongoDB cache',
    flowSteps: [
      {
        step: '01',
        title: 'Query Intent Generation',
        desc: 'Gemini converts user budget, occasion, gender, mood, and color inputs into targeted category search slugs.',
        tech: '@google/genai (Gemini)',
      },
      {
        step: '02',
        title: '3-Tier Candidate Retrieval',
        desc: 'Queries slug-indexed MongoDB first, falls back to parallel live Myntra scrapes (auto-cached via bulkWrite upsert), then fuzzy local fallback.',
        tech: 'Mongoose / Axios',
      },
      {
        step: '03',
        title: 'Grounded Outfit Selection',
        desc: 'Deduplicates brands, formats candidates into item_id catalog lines, and prompts Gemini to assemble budget-compliant outfits.',
        tech: 'styleEngine.js',
      },
      {
        step: '04',
        title: 'Hydration & Proxy Delivery',
        desc: 'Maps selected item_ids back to full product metadata, enforces budget post-filtering, and rewrites image URLs through /api/image-proxy.',
        tech: 'Express / React',
      },
    ],
    codeSnippet: {
      language: 'javascript',
      filename: 'services/styleEngine.js',
      code: `    // Tier 1: Check Database / Slug Cache first (ultra-fast < 5ms)
    let scraped = await getProductsBySlug(step.slug, gender, 15);

    if (!scraped || scraped.length === 0) {
      // Tier 2: Live scrape with short 3s timeout and 0 retries
      scraped = await fetchMyntraLive(step.slug, 15, 0);
      if (scraped && scraped.length > 0) {
        autoCacheProducts(scraped, step.slug, gender, mappedCategory).catch(() => {});
      } else {
        // Tier 3: Generic text-search fallback on all local products
        const localProducts = await getLocalProducts(gender);
        scraped = searchLocalFallback(localProducts, step.category, step.slug, gender);
      }
    }`,
    },
    tradeoffs: [
      {
        decision: 'Self-growing MongoDB slug cache + 3-tier fallback over live-only scraping',
        rationale: 'Cloud hosts frequently get blocked by e-commerce anti-bot protections and live scraping adds latency; caching scraped items by searchSlugs with unique productUrl upserts lets local runs populate a reusable production catalog.',
        alternative: 'Live scraping on every request, which fails when upstream blocks datacenter IPs and increases response latency.',
      },
      {
        decision: 'Two-pass LLM pipeline with catalog ID hydration over single-pass open-ended generation',
        rationale: 'Passing numbered catalog items (item_1..item_n) forces Gemini to pick real, in-stock products with verified prices so budget totals and buy links remain accurate.',
        alternative: 'Single-pass text generation, which risks hallucinated product names, broken URLs, and inaccurate price sums.',
      },
    ],
  },
  {
    id: 'telestore',
    name: 'TeleStore',
    subtitle: 'Encrypted MTProto Chunk Storage & Range Streaming Engine',
    badge: 'Storage & Streaming Systems',
    latency: '150MB in-memory LRU cache + next-chunk prefetching',
    flowSteps: [
      {
        step: '01',
        title: 'Chunked Upload & Checksum',
        desc: 'Client computes a streaming SHA-256 hash and uploads 5MB (video) or 50MB (default) chunks under a resumable UploadSession.',
        tech: 'React + TypeScript + SHA-256',
      },
      {
        step: '02',
        title: 'AES-256-GCM Encryption',
        desc: 'Each chunk buffer is encrypted with a random 12-byte IV and 16-byte auth tag before leaving the backend.',
        tech: 'Node.js crypto (aes-256-gcm)',
      },
      {
        step: '03',
        title: 'MTProto Storage & Indexing',
        desc: 'Encrypted chunks are uploaded to Telegram via MTProto while chunk IDs, IVs, and folder metadata are indexed in MongoDB.',
        tech: 'GramJS (telegram) + MongoDB',
      },
      {
        step: '04',
        title: 'Range Streaming & LRU Cache',
        desc: 'Download and video Range requests check the 150MB LRU cache first; cache misses fetch, decrypt, cache, and prefetch the next chunk.',
        tech: 'Express HTTP Range + ChunkCache',
      },
    ],
    codeSnippet: {
      language: 'javascript',
      filename: 'telestore-backend/src/utils/chunkCache.js',
      code: `get(key) {
  if (!this.cache.has(key)) return null;
  const entry = this.cache.get(key);
  this.cache.delete(key);
  this.cache.set(key, entry);
  return entry.buffer;
}

set(key, buffer) {
  while (this.currentSize + buffer.length > this.maxSize && this.cache.size > 0) {
    const oldestKey = this.cache.keys().next().value;
    this.currentSize -= this.cache.get(oldestKey).buffer.length;
    this.cache.delete(oldestKey);
  }
  this.cache.set(key, { buffer, cachedAt: Date.now() });
  this.currentSize += buffer.length;
}`,
    },
    tradeoffs: [
      {
        decision: '5MB chunks for video files vs. 50MB chunks for all other files',
        rationale:
          'Smaller 5MB video chunks reduce seek latency, memory spikes, and wasted bandwidth during HTTP Range requests, while 50MB chunks minimize Telegram API round-trips for bulk documents and archives.',
        alternative:
          'A uniform 50MB chunk size across all MIME types, which forces downloading and decrypting up to 50MB before serving a small video seek offset.',
      },
      {
        decision: 'Bounded 150MB in-memory Map-based LRU cache with in-flight deduplication',
        rationale:
          'Fits comfortably inside 512MB free-tier Node containers with zero external dependencies while preventing duplicate Telegram fetches when concurrent Range requests hit the same chunk.',
        alternative:
          'External Redis caching or unencrypted local disk caching, which adds deployment overhead or risks persisting decrypted user data on disk.',
      },
    ],
  },
  {
    id: 'codeinterview',
    name: 'CodeInterview',
    subtitle: 'Real-time multi-party code editor synchronization',
    badge: 'Distributed Systems',
    latency: '< 50ms sync latency',
    flowSteps: [
      {
        step: '01',
        title: 'Monaco Buffer Event',
        desc: 'Candidate keystrokes captured via Monaco Editor onChange event listener, debounced at 16ms frame boundaries.',
        tech: 'React / Monaco SDK',
      },
      {
        step: '02',
        title: 'Delta Packet Dispatch',
        desc: 'Client transmits minimal line-column diff payload over persistent WebSocket connection rather than full file text.',
        tech: 'WebSockets (Socket.io)',
      },
      {
        step: '03',
        title: 'Room Multiplexer',
        desc: 'Node.js event broker validates interview session token, writes delta to in-memory room ring buffer, and broadcasts to peers.',
        tech: 'Node.js / Express',
      },
      {
        step: '04',
        title: 'Remote Cursor & Buffer Merge',
        desc: 'Interviewer client receives diff, applies virtualized cursor position marker, and updates Monaco document model seamlessly.',
        tech: 'Client State Reconciliation',
      },
    ],
    codeSnippet: {
      language: 'typescript',
      filename: 'services/syncBroker.ts',
      code: `// Bidirectional WebSocket Room Synchronization & Delta Dispatch
io.on('connection', (socket: Socket) => {
  socket.on('join-session', async ({ roomId, candidateId }: SessionPayload) => {
    socket.join(roomId);
    
    // Broadcast live Monaco cursor & diff buffer changes
    socket.on('editor-delta', (delta: EditorDelta) => {
      // Validate sequence timestamp to prevent out-of-order packet application
      if (delta.timestamp < sessionState[roomId]?.lastSeq) return;
      sessionState[roomId].lastSeq = delta.timestamp;

      // Broadcast to interviewers with sub-50ms delivery
      socket.to(roomId).emit('remote-buffer-sync', {
        range: delta.range,
        text: delta.text,
        senderId: candidateId,
        cursor: delta.cursor,
      });
    });
  });
});`,
    },
    tradeoffs: [
      {
        decision: 'Delta diff packets over full-document broadcast',
        rationale: 'Reduces WebSocket packet size from 80KB+ on large source files to <250 bytes per keystroke, eliminating bandwidth throttling.',
        alternative: 'Full-string document exchange (causes visible UI stutter and high server memory overhead).',
      },
      {
        decision: 'In-memory ring buffer with periodic MongoDB flushes',
        rationale: 'Allows keystroke-level sync to remain non-blocking while ensuring recovery if a browser disconnects.',
        alternative: 'Direct database writes per keystroke (would exhaust connection pools at 50+ concurrent candidates).',
      },
    ],
  },
];

export const SystemArchitectureInspector: React.FC = () => {
  const [selectedSystemId, setSelectedSystemId] = useState<string>('klause');
  const [activeTab, setActiveTab] = useState<'flow' | 'code' | 'tradeoffs'>('flow');

  const system = SYSTEMS.find((s) => s.id === selectedSystemId) || SYSTEMS[0];

  return (
    <section className="py-12 border-b border-border text-left" id="system-design">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Header: grounded, technical */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
          <div>
            <h2 className="font-serif text-2xl text-text-primary font-normal tracking-tight">
              System Architecture &amp; Implementation
            </h2>
            <p className="text-xs text-text-muted font-mono mt-1">
              Interactive inspection of real engineering dataflows, production code, and trade-offs.
            </p>
          </div>
          <span className="text-xs text-text-muted font-mono">
            {system.latency}
          </span>
        </div>

        {/* System Selector Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
          {SYSTEMS.map((s) => {
            const isSelected = s.id === system.id;
            return (
              <button
                key={s.id}
                onClick={() => setSelectedSystemId(s.id)}
                className={`p-3 text-left rounded border transition-colors ${
                  isSelected
                    ? 'bg-surface border-text-primary shadow-xs'
                    : 'bg-surface-raised border-border hover:border-border-active'
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono text-text-muted">{s.badge}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-text-primary" />}
                </div>
                <div className="font-serif font-medium text-sm text-text-primary">{s.name}</div>
                <div className="text-xs text-text-secondary mt-0.5 line-clamp-1">{s.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* View mode toggle: Flow / Code / Tradeoffs */}
        <div className="border border-border rounded bg-surface overflow-hidden">
          <div className="px-4 py-2.5 border-b border-border bg-surface-raised flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab('flow')}
                className={`px-3 py-1 text-xs rounded transition-colors inline-flex items-center gap-1.5 ${
                  activeTab === 'flow'
                    ? 'bg-surface text-text-primary font-medium border border-border shadow-xs'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Network className="w-3.5 h-3.5" />
                Dataflow Architecture
              </button>
              <button
                onClick={() => setActiveTab('code')}
                className={`px-3 py-1 text-xs rounded transition-colors inline-flex items-center gap-1.5 ${
                  activeTab === 'code'
                    ? 'bg-surface text-text-primary font-medium border border-border shadow-xs'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                Production Implementation
              </button>
              <button
                onClick={() => setActiveTab('tradeoffs')}
                className={`px-3 py-1 text-xs rounded transition-colors inline-flex items-center gap-1.5 ${
                  activeTab === 'tradeoffs'
                    ? 'bg-surface text-text-primary font-medium border border-border shadow-xs'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Engineering Trade-offs
              </button>
            </div>

            <span className="text-xs text-text-muted font-mono">
              {system.name} // {system.badge}
            </span>
          </div>

          {/* Tab Content */}
          <div className="p-5">
            {/* 1. DATAFLOW VIEW */}
            {activeTab === 'flow' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  {system.flowSteps.map((step, idx) => (
                    <div
                      key={step.step}
                      className="p-3 rounded border border-border bg-surface-raised/60 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono text-text-muted">{step.step}</span>
                          {idx < system.flowSteps.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-text-muted hidden md:inline" />
                          )}
                        </div>
                        <h4 className="text-xs font-medium text-text-primary font-sans mb-1">
                          {step.title}
                        </h4>
                        <p className="text-xs text-text-secondary leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                      <div className="mt-3 pt-2 border-t border-border/60 text-[11px] font-mono text-text-muted">
                        {step.tech}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 2. PRODUCTION CODE VIEW */}
            {activeTab === 'code' && (
              <div>
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-border text-xs font-mono text-text-muted">
                  <span>{system.codeSnippet.filename}</span>
                  <span>{system.codeSnippet.language}</span>
                </div>
                <pre className="p-4 rounded bg-surface-raised border border-border text-xs font-mono text-text-primary overflow-x-auto leading-relaxed">
                  <code>{system.codeSnippet.code}</code>
                </pre>
              </div>
            )}

            {/* 3. TRADEOFFS VIEW */}
            {activeTab === 'tradeoffs' && (
              <div className="space-y-3">
                {system.tradeoffs.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded border border-border bg-surface-raised/40 space-y-1.5"
                  >
                    <div className="text-xs font-medium text-text-primary font-sans flex items-baseline gap-2">
                      <span className="text-text-muted font-mono text-[11px]">0{idx + 1}.</span>
                      <span>Decision: {item.decision}</span>
                    </div>
                    <div className="text-xs text-text-secondary pl-5 leading-relaxed">
                      <strong className="text-text-primary font-medium">Why: </strong>
                      {item.rationale}
                    </div>
                    <div className="text-xs text-text-muted pl-5 italic leading-relaxed">
                      <strong>Alternative considered: </strong>
                      {item.alternative}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
