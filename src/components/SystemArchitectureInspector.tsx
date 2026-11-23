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
  {
    id: 'klause',
    name: 'KLAUSE',
    subtitle: 'Desktop AI assistant with 10-intent routing & vector memory',
    badge: 'AI & Intent Systems',
    latency: '< 300ms pipeline dispatch',
    flowSteps: [
      {
        step: '01',
        title: 'Multimodal Input Capture',
        desc: 'Receives user query through speech-to-text, text prompt, or screen frame capture.',
        tech: 'Python / Whisper / OpenCV',
      },
      {
        step: '02',
        title: 'Vector Memory Recall',
        desc: 'Queries local FAISS vector index to pull the 3 most relevant user preferences and historical sessions.',
        tech: 'FAISS / SentenceTransformers',
      },
      {
        step: '03',
        title: 'Few-Shot Intent Classification',
        desc: 'Gemini model parses input against memory context to produce a structured JSON intent with schema validation.',
        tech: 'Gemini API / Pydantic',
      },
      {
        step: '04',
        title: 'Async Module Dispatch',
        desc: 'FastAPI async worker routes payload to the target tool registry (Desktop Automation, Code Assistant, or Memory).',
        tech: 'FastAPI / SQLite WAL',
      },
    ],
    codeSnippet: {
      language: 'python',
      filename: 'core/dispatcher.py',
      code: `# Async Intent-Planner-Dispatcher Pipeline
async def dispatch_command(query: str, session_ctx: UserContext) -> ActionResponse:
    # 1. Semantic memory recall from local FAISS vector index
    query_vector = embedding_model.encode([query])
    relevant_memories = faiss_index.search(query_vector, top_k=3)
    
    # 2. Structured intent classification with context
    intent_spec = await gemini_client.classify_intent(
        prompt=query,
        user_context=relevant_memories,
        allowed_domains=MODULE_REGISTRY.keys()
    )
    
    # 3. Non-blocking asynchronous tool execution
    executor = MODULE_REGISTRY.get(intent_spec.category)
    return await executor.execute(intent_spec.parameters)`,
    },
    tradeoffs: [
      {
        decision: 'Local FAISS index + SQLite WAL mode over cloud vector DB',
        rationale: 'Enables offline desktop operation with zero external network latency and <10ms local vector lookups.',
        alternative: 'Pinecone or Weaviate cloud databases (adds 120ms roundtrip network latency and API cost per query).',
      },
      {
        decision: 'Deterministic fallback heuristics alongside LLM classification',
        rationale: 'Common system commands (volume, app launches) execute in <5ms without consuming LLM API calls.',
        alternative: 'Routing all commands through LLM prompts (costly and unreliable for basic desktop triggers).',
      },
    ],
  },
  {
    id: 'nexusrag',
    name: 'NexusRAG',
    subtitle: 'Hybrid BM25 + dense neural retrieval pipeline',
    badge: 'Applied Information Retrieval',
    latency: '< 120ms retrieval latency',
    flowSteps: [
      {
        step: '01',
        title: 'Dual Query Ingestion',
        desc: 'Incoming technical query simultaneously tokenized for lexical BM25 and embedded via sentence-transformers.',
        tech: 'FastAPI / Tokenizers',
      },
      {
        step: '02',
        title: 'Parallel Index Query',
        desc: 'Queries sparse lexical index and dense Qdrant collection concurrently to capture keywords and semantic nuances.',
        tech: 'Qdrant / BM25 Sparse',
      },
      {
        step: '03',
        title: 'Cross-Encoder Reranking',
        desc: 'Top 25 combined candidates scored with a cross-encoder model to filter semantic drift and hallucination.',
        tech: 'Cross-Encoder / PyTorch',
      },
      {
        step: '04',
        title: 'Context Assembly & Citations',
        desc: 'Compresses context into token budget with strict document citation anchors for LLM synthesis.',
        tech: 'Gemini / Context Compressor',
      },
    ],
    codeSnippet: {
      language: 'python',
      filename: 'retrieval/hybrid_search.py',
      code: `# Hybrid Sparse-Dense Retrieval with Cross-Encoder Scoring
async def search_hybrid(query: str, top_k: int = 5) -> List[DocumentChunk]:
    dense_vec = await embedder.encode_async(query)
    sparse_vec = bm25_encoder.encode(query)
    
    # Concurrent hybrid query via Qdrant
    raw_hits = await qdrant.query_points(
        collection_name="tech_docs",
        query=sparse_vec,
        using="bm25",
        prefetch=[Prefetch(query=dense_vec, using="dense", limit=25)]
    )
    
    # Re-rank candidates using cross-encoder
    reranked = cross_encoder.rerank(query=query, documents=raw_hits, top_n=top_k)
    return reranked`,
    },
    tradeoffs: [
      {
        decision: 'Two-stage hybrid retrieval (sparse + dense) over pure vector search',
        rationale: 'Pure dense vector search struggles on exact product codes, function names, and error codes; BM25 guarantees keyword match.',
        alternative: 'Pure dense vector search (misses critical exact-string technical identifiers).',
      },
      {
        decision: 'Cross-encoder reranker on top-25 instead of entire index',
        rationale: 'Cross-encoders are compute-intensive; running them on a pre-filtered top-25 achieves 94%+ precision within 80ms.',
        alternative: 'Running cross-encoders over all candidate chunks (prohibitively slow for production requests).',
      },
    ],
  },
];

export const SystemArchitectureInspector: React.FC = () => {
  const [selectedSystemId, setSelectedSystemId] = useState<string>('codeinterview');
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6">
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
