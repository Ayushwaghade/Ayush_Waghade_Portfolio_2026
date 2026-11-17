import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Code2,
  TrendingUp,
} from 'lucide-react';
import { Project, ProjectScore, ParsedIntent } from '../types/portfolio';

interface ProjectCardProps {
  project: Project;
  scoreInfo?: ProjectScore;
  intent: ParsedIntent;
  rank: number;
}

// Technical architecture & code highlights for technical recruiters & hiring managers
const ARCHITECTURE_SNIPPETS: Record<
  string,
  { label: string; language: string; code: string; archNote: string }
> = {
  klause: {
    label: 'KLAUSE Intent-Planner-Dispatcher Pipeline',
    language: 'python',
    code: `# FastAPI + Gemini Intent Pipeline
async def dispatch_command(query: str, user_ctx: UserContext):
    # 1. Semantic memory recall via FAISS vector search
    query_emb = embedding_model.encode(query)
    relevant_memories = faiss_index.search(query_emb, top_k=3)
    
    # 2. Few-shot intent classification via Gemini
    intent = await gemini_client.classify_intent(query, context=relevant_memories)
    
    # 3. Async module execution (Memory, Voice, Vision, OS Automation)
    handler = MODULE_REGISTRY.get(intent.category)
    return await handler.execute(intent.payload)`,
    archNote:
      'Engineered with modular plugin decoupling, persistent SQLite WAL mode, and sub-300ms command dispatch across 10 distinct intent domains.',
  },
  codeinterview: {
    label: 'CodeInterview Sub-50ms WebSocket Room Sync',
    language: 'typescript',
    code: `// Bidirectional WebSocket Room Dispatcher (Node.js)
io.on('connection', (socket) => {
  socket.on('join-interview-room', ({ roomId, userId }) => {
    socket.join(roomId);
    
    // Broadcast live Monaco cursor & buffer changes
    socket.on('editor-change', (deltaPayload) => {
      socket.to(roomId).emit('remote-editor-sync', {
        delta: deltaPayload,
        author: userId,
        timestamp: performance.now(),
      });
    });
  });
});`,
    archNote:
      'Zero-lag cursor virtualization, Monaco Editor split-views, and automated Gemini-driven coding challenge generation with hidden unit tests.',
  },
  agrohelp: {
    label: 'AgroHelp Crop Pathology ML Inference Pipeline',
    language: 'python',
    code: `# Crop Disease Classification & Firebase Live Sync
@app.post("/api/diagnose-crop")
async def diagnose_leaf_image(file: UploadFile = File(...)):
    # Preprocess image tensor
    tensor = preprocess_agri_image(await file.read())
    
    # Run classification model
    predictions = model(tensor)
    disease_class, confidence = post_process(predictions)
    
    # Real-time synchronization to field officer Firebase node
    await firebase_db.reference(f"field_reports/{uuid4()}").set({
        "disease": disease_class,
        "confidence": float(confidence),
        "timestamp": datetime.utcnow().isoformat()
    })
    return {"diagnosis": disease_class, "confidence": confidence}`,
    archNote:
      'Custom image classification pipeline paired with asynchronous REST endpoints and Firebase distributed field synchronization.',
  },
  nexusrag: {
    label: 'NexusRAG Hybrid Sparse + Dense Vector Search',
    language: 'python',
    code: `# FastAPI + Qdrant Sparse/Dense Retrieval
async def retrieve_hybrid(query: str, top_k: int = 5):
    dense_emb = await embedding_model.encode(query)
    sparse_emb = bm25_encoder.encode(query)
    
    # Dual-channel Qdrant hybrid query
    hits = await qdrant.query_points(
        collection="enterprise_docs",
        query=sparse_emb,
        using="bm25",
        prefetch=[Prefetch(query=dense_emb, using="dense", limit=25)]
    )
    return cross_encoder.rerank(query, hits, limit=top_k)`,
    archNote:
      'Sparse BM25 combined with dense neural embeddings and secondary cross-encoder re-ranking for zero-hallucination factual grounding.',
  },
  devpulse: {
    label: 'DevPulse High-Frequency WebSocket Stream Aggregator',
    language: 'typescript',
    code: `// Resilient Real-Time Ring Buffer Dispatcher
class TelemetryStreamer {
  private buffer: MetricPacket[] = [];
  
  public push(metric: MetricPacket): void {
    this.buffer.push(metric);
    if (this.buffer.length >= 100) this.flush();
  }
  
  private flush(): void {
    const compressed = lz4.compress(this.buffer);
    socketServer.to('live-metrics').emit('stream-delta', compressed);
    this.buffer = [];
  }
}`,
    archNote:
      'High-frequency ring-buffer aggregation streaming 10,000+ events/sec into virtualized SVG/Canvas charting pipelines without UI thread blocking.',
  },
  omniagent: {
    label: 'OmniAgent Vision-Language DOM Navigation Loop',
    language: 'python',
    code: `# Multimodal Visual Grounding & Self-Correcting Execution
async def step_agent(page: Page, user_goal: str):
    screenshot = await page.screenshot(type="jpeg")
    dom_accessibility_tree = await extract_ax_tree(page)
    
    # Query Gemini 1.5 Pro vision with structured action schema
    action = await gemini.generate_action(
        goal=user_goal,
        viewport_image=screenshot,
        ax_tree=dom_accessibility_tree
    )
    return await apply_page_action(page, action)`,
    archNote:
      'Vision-language action planning loop combining real-time screenshots and accessibility trees for resilient autonomous RPA workflows.',
  },
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  scoreInfo,
  intent,
  rank,
}) => {
  const [showDeepDive, setShowDeepDive] = useState(false);

  const score = scoreInfo?.score || 75;
  const highlight = scoreInfo?.highlight || project.adaptiveHighlights[0];
  const targetStackLower = intent.targetStack.map((s) => s.toLowerCase());
  const snippet = ARCHITECTURE_SNIPPETS[project.id];
  const isTopMatch = rank === 1;
  const isAIML = project.primaryDomain === 'ai-ml';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.1, margin: "-20px" }}
      transition={{
        duration: 0.45,
        delay: Math.min((rank - 1) * 0.05, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`rounded-2xl p-4 sm:p-5 flex flex-col justify-between relative group h-full ${
        isTopMatch ? 'project-card--top-match' : 'project-card'
      }`}
    >
      {/* Top Header: Rank, Domain, Top Match, Match Score */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-md text-xs font-mono font-semibold ${
                isTopMatch
                  ? 'bg-cognac text-white shadow-sm'
                  : 'bg-surface-raised/80 border border-border/80 text-text-muted'
              }`}
            >
              #{rank}
            </span>

            <span
              className={`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded border font-medium ${
                isAIML
                  ? 'text-plum bg-plum/10 border-plum/30'
                  : 'text-cognac bg-cognac/10 border-cognac/30'
              }`}
            >
              {isAIML ? 'AI / ML' : 'Full Stack'}
            </span>

            {isTopMatch && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-cognac bg-cognac/10 border border-cognac/30 px-1.5 py-0.5 rounded">
                <TrendingUp className="w-2.5 h-2.5 text-cognac" />
                #1 Match
              </span>
            )}
          </div>

          {/* Relevance Score Pill */}
          <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cognac/10 border border-cognac/30 text-cognac text-[11px] font-mono font-medium">
            <Sparkles className="w-3 h-3 text-cognac" />
            <span>{score}%</span>
          </div>
        </div>

        {/* Project Title & Subtitle */}
        <div className="mb-2.5">
          <h3 className="text-base sm:text-lg font-heading font-semibold text-text-primary tracking-tight group-hover:text-cognac transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-text-secondary mt-0.5 font-normal line-clamp-1">
            {project.subtitle}
          </p>
        </div>

        {/* Adaptive Highlight Box with Frosted Acrylic */}
        <div className="glass-panel rounded-xl p-3 mb-2.5 relative border border-glass-border">
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-cognac mb-1">
            <Sparkles className="w-2.5 h-2.5 text-cognac" />
            <span className="uppercase tracking-wider font-semibold truncate">
              {highlight.headline}
            </span>
          </div>
          <p className="text-xs text-text-secondary leading-relaxed mb-2 line-clamp-2">
            {highlight.summary}
          </p>

          <ul className="space-y-1">
            {highlight.bullets.slice(0, 2).map((bullet, idx) => (
              <li key={idx} className="flex items-start gap-1.5 text-[11px] text-text-secondary leading-snug">
                <CheckCircle2 className="w-3 h-3 text-sage mt-0.5 flex-shrink-0" />
                <span className="line-clamp-1">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verified Technical Metrics in Honey Amber */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2.5">
            {project.metrics.map((metric, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-honey/10 text-honey border border-honey/25 font-medium"
              >
                ⚡ {metric}
              </span>
            ))}
          </div>
        )}

        {/* Technical Architecture Deep Dive Toggle */}
        {snippet && (
          <div className="mb-2.5">
            <button
              onClick={() => setShowDeepDive((prev) => !prev)}
              className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-surface-raised/70 hover:bg-surface-overlay border border-border/80 text-[11px] font-mono text-text-secondary transition-colors"
            >
              <span className="flex items-center gap-1.5 text-cognac font-medium">
                <Code2 className="w-3 h-3" />
                <span>{showDeepDive ? 'Hide Architecture' : 'View Architecture'}</span>
              </span>
              {showDeepDive ? <ChevronUp className="w-3.5 h-3.5 text-text-muted" /> : <ChevronDown className="w-3.5 h-3.5 text-text-muted" />}
            </button>

            <AnimatePresence>
              {showDeepDive && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto', transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } }}
                  exit={{ opacity: 0, height: 0, transition: { duration: 0.18, ease: [0.4, 0, 1, 1] } }}
                  className="overflow-hidden mt-1.5"
                >
                  <div className="bg-surface/90 rounded-xl border border-border/80 p-3 font-mono text-[10px]">
                    <div className="text-text-muted text-[10px] uppercase font-semibold mb-1 flex items-center justify-between">
                      <span className="truncate">// {snippet.label}</span>
                      <span className="text-cognac ml-2">{snippet.language}</span>
                    </div>
                    <pre className="text-text-code overflow-x-auto p-2 bg-surface-raised/80 rounded-lg border border-border/70 leading-relaxed text-[10px]">
                      {snippet.code}
                    </pre>
                    <p className="text-text-muted text-[10px] mt-1.5 italic line-clamp-2">
                      💡 {snippet.archNote}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Bottom Footer: Tech Stack & Outbound Links */}
      <div className="pt-2.5 border-t border-border/70 relative z-10">
        <div className="flex flex-wrap gap-1 mb-2.5">
          {project.stack.slice(0, 5).map((tech) => {
            const isMatch = targetStackLower.some(
              (t) => tech.toLowerCase().includes(t) || t.includes(tech.toLowerCase())
            );
            return (
              <span
                key={tech}
                className={`text-[10px] px-2 py-0.5 rounded font-mono transition-all ${
                  isMatch
                    ? 'bg-cognac/15 text-cognac border border-cognac/30 font-semibold'
                    : 'bg-surface-raised/60 text-text-muted border border-border/60 hover:text-text-secondary hover:border-border'
                }`}
              >
                {tech}
              </span>
            );
          })}
          {project.stack.length > 5 && (
            <span className="text-[10px] px-1.5 py-0.5 rounded font-mono text-text-muted bg-surface-raised/40 border border-border/40">
              +{project.stack.length - 5}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-0.5">
          {scoreInfo && scoreInfo.matchReasons && scoreInfo.matchReasons.length > 0 ? (
            <span className="text-[10px] text-text-muted font-mono truncate max-w-[130px]">
              {scoreInfo.matchReasons[0]}
            </span>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-text-secondary hover:text-text-primary bg-surface-raised/80 hover:bg-surface-overlay px-2.5 py-1 rounded-lg border border-border/80 transition-colors shadow-sm"
              >
                <Github className="w-3 h-3" />
                <span>Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-white bg-cognac hover:opacity-90 px-2.5 py-1 rounded-lg transition-colors shadow-sm"
              >
                <ExternalLink className="w-3 h-3" />
                <span>Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
