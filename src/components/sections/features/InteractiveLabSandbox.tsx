import { useState } from "react";
import { Terminal, CheckCircle2, Play, Code2, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import MakroTitle from "@/components/kit/MakroTitle";

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;
const HEADER_VIEW = { once: true, margin: "0px 0px -8% 0px" } as const;

const labModules = [
  {
    id: "transformer",
    title: "Transformer Fine-Tuning",
    category: "Deep Learning",
    badge: "Interactive Lab",
    description: "Explore parameter-efficient LoRA adapters and quantization pipelines on custom datasets.",
    stats: { speed: "Optimized", memory: "Low VRAM", accuracy: "High Precision" },
    codeSnippet: `import { SynapseFlowCore, LoRAConfig } from "@synapseflow/ai";

// Initialize adaptive fine-tuning pipeline
const pipeline = new SynapseFlowCore.FineTuner({
  baseModel: "llama-3-70b-instruct",
  loraRank: 16,
  targetModules: ["q_proj", "v_proj"],
  precision: "fp8_e4m3fn"
});

// Stream real-time gradient optimization
await pipeline.train({ dataset: "custom_domain_corpus" });`,
    outputLogs: [
      "[INFO] Loading quantization weights... DONE",
      "[INFO] Applying LoRA adapters to q_proj, v_proj...",
      "[TRAIN] Epoch Loop | Loss Converged | GPU Memory Optimized",
      "[SUCCESS] Model optimized for low-latency inference."
    ]
  },
  {
    id: "agents",
    title: "Autonomous Agent Mesh",
    category: "Multi-Agent Systems",
    badge: "Production Ready",
    description: "Architect self-healing agent topologies with dynamic DAG execution and tool routing.",
    stats: { throughput: "120 ops/s", latency: "14ms", reliability: "99.99%" },
    codeSnippet: `import { AgentOrchestrator, ToolRegistry } from "@synapseflow/agents";

const orchestrator = new AgentOrchestrator({
  maxRetries: 3,
  consensusMode: "plurality"
});

// Bind autonomous execution loop
orchestrator.registerAgent("ResearchAgent", {
  tools: [ToolRegistry.VectorSearch, ToolRegistry.WebBrowser],
  evaluator: "PrecisionCheckV2"
});`,
    outputLogs: [
      "[AGENT] ResearchAgent initialized with 4 tools.",
      "[EXEC] Sub-task decomposed into 3 parallel steps.",
      "[EVAL] Self-correcting prompt anomaly... Resolved.",
      "[RESULT] Autonomous synthesis verified by evaluator."
    ]
  },
  {
    id: "rag",
    title: "Vector Retrieval & RAG",
    category: "Knowledge Graphs",
    badge: "Enterprise",
    description: "High-dimensional vector embeddings with hybrid dense-sparse retrieval pipelines.",
    stats: { recall: "98.7% @ k=5", indexTime: "0.4ms", scale: "10B Vectors" },
    codeSnippet: `import { VectorIndex, HybridRetriever } from "@synapseflow/rag";

const index = new VectorIndex({
  dimension: EMBEDDING_DIM,
  metric: "cosine",
  hnswM: 16
});

const retriever = new HybridRetriever({ index, alpha: 0.75 });
const results = await retriever.query("Transformer architecture breakdown");`,
    outputLogs: [
      "[INDEX] Query embedded into dense vector space.",
      "[SEARCH] HNSW graph traversed across 10M nodes.",
      "[HYBRID] Sparse BM25 combined with dense semantic match.",
      "[RETRIEVAL] Top 5 relevant context blocks returned."
    ]
  }
];

import SlideArrowButton from "@/components/showcase/SlideArrowButton";

export default function InteractiveLabSandbox() {
  const reduce = useReducedMotion();
  const [activeTab, setActiveTab] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const activeModule = labModules[activeTab];

  const handleRun = () => {
    setIsRunning(true);
    setTimeout(() => setIsRunning(false), 1200);
  };

  return (
    <section aria-label="Interactive Code Labs" className="py-[var(--section-space)] text-foreground relative overflow-hidden border-t border-border/40">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-primary/10 via-accent/15 to-sky-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={SPRING}
            className="rounded-full bg-secondary px-3.5 py-1 text-[length:var(--text-label)] leading-[1.5] text-secondary-foreground whitespace-nowrap inline-flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Interactive Code Labs</span>
          </motion.p>

          <MakroTitle
            text="Experience the SynapseFlow Interactive Simulator"
            highlight="SynapseFlow Interactive Simulator"
            className="mt-5 max-w-[20em] text-center text-[length:var(--text-h1)] leading-[1.2] tracking-[var(--heading-tracking)]"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={HEADER_VIEW}
            transition={{ ...SPRING, delay: 0.1 }}
            className="mt-4 max-w-xl font-[family-name:var(--font-body)] text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
          >
            Test real-time code environments, monitor memory allocation, and observe automated AI agent workflows directly inside your browser.
          </motion.p>
        </div>

        {/* Tab Navigation */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={HEADER_VIEW}
          transition={{ ...SPRING, delay: 0.15 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          {labModules.map((mod, idx) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-[var(--radius-button)] text-[length:var(--text-body)] font-medium transition-all duration-300 border ${
                activeTab === idx
                  ? "bg-primary/10 border-primary/40 text-foreground shadow-xs shadow-sky-500/10"
                  : "bg-card/60 border-border text-muted-foreground hover:text-foreground hover:bg-card"
              }`}
            >
              <Code2 className={`w-4 h-4 ${activeTab === idx ? "text-primary" : "text-muted-foreground"}`} />
              <span>{mod.title}</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground font-mono">
                {mod.badge}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Main Console Box */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={SPRING}
          className="rounded-[var(--radius-card)] border border-border bg-card text-card-foreground shadow-2xl backdrop-blur-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left Panel: Code & Info */}
          <div className="lg:col-span-7 p-[clamp(1.25rem,2.6vw,2.25rem)] border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-between">
            <div>
              {/* Module Metadata */}
              <div className="flex items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-[length:var(--text-small)] font-mono uppercase tracking-wider text-primary font-semibold">
                    {activeModule.category}
                  </span>
                  <h3 className="text-[length:var(--text-h3)] font-bold text-foreground font-[family-name:var(--font-heading)] mt-0.5 leading-[1.3]">
                    {activeModule.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={handleRun}
                  disabled={isRunning}
                  className="btn-primary btn-sm disabled:cursor-default disabled:opacity-60 shrink-0"
                >
                  <Play className={`w-3.5 h-3.5 ${isRunning ? "animate-spin" : ""}`} />
                  <span>{isRunning ? "Executing..." : "Run Simulation"}</span>
                </button>
              </div>

              <p className="text-[length:var(--text-body)] leading-[1.6] text-muted-foreground mb-6">
                {activeModule.description}
              </p>

              {/* Code IDE Window */}
              <div className="rounded-[calc(var(--radius-card)-0.5rem)] border border-border bg-deep p-4 font-mono text-[length:var(--text-small)] text-primary overflow-x-auto relative">
                <div className="flex items-center gap-1.5 pb-3 mb-3 border-b border-border/60 text-muted-foreground">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-[11px] text-muted-foreground">playground.ts</span>
                </div>
                <pre className="leading-relaxed">
                  <code>{activeModule.codeSnippet}</code>
                </pre>
              </div>
            </div>

            {/* Bottom Key Performance Metrics */}
            <div className="mt-6 pt-4 border-t border-border grid grid-cols-3 gap-3 text-center">
              {Object.entries(activeModule.stats).map(([key, val]) => (
                <div key={key} className="rounded-[var(--radius-button)] bg-background/50 p-2.5 border border-border">
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground capitalize">{key}</div>
                  <div className="text-[length:var(--text-body-lg)] font-bold text-primary font-mono mt-0.5">{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel: Real-time Telemetry & Output Console */}
          <div className="lg:col-span-5 bg-deep p-[clamp(1.25rem,2.6vw,2.25rem)] text-deep-foreground flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-4 mb-4 border-b border-border/60 text-[length:var(--text-small)] font-mono text-muted-foreground">
                <Terminal className="w-4 h-4 text-emerald-600" />
                <span>Execution Output Console</span>
              </div>

              <div className="space-y-3 font-mono text-[length:var(--text-small)]">
                {activeModule.outputLogs.map((log, i) => (
                  <div key={i} className="flex items-start gap-2 text-deep-foreground">
                    <span className="text-emerald-600 font-bold">›</span>
                    <span className={log.includes("SUCCESS") ? "text-emerald-600 font-semibold" : log.includes("TRAIN") ? "text-primary font-medium" : "text-muted-foreground"}>
                      {log}
                    </span>
                  </div>
                ))}

                {isRunning && (
                  <div className="flex items-center gap-2 text-primary animate-pulse pt-2">
                    <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
                    <span>Processing live matrix gradients...</span>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Platform Access CTA */}
            <div className="mt-8 pt-4 border-t border-border/60">
              <div className="flex items-center justify-between text-[length:var(--text-small)] text-muted-foreground mb-4">
                <span className="flex items-center gap-1.5 text-emerald-600 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Self-Paced Sandbox Included
                </span>
                <span>Unlimited API Access</span>
              </div>
              <SlideArrowButton
                href="#contact-dark-form-card"
                text="Unlock Full Course Modules"
                variant="primary"
                className="w-full justify-center"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
