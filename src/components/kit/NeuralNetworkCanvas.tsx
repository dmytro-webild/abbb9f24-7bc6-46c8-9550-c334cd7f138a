import { useEffect, useRef, useState } from "react";

export type NetworkPattern = "spread" | "brain" | "chip" | "globe" | "atom";

interface NodeItem {
  id: string;
  layerIndex: number;
  relX: number;
  relY: number;
  targetRelX: number;
  targetRelY: number;
  x: number;
  y: number;
  radius: number;
  activation: number;
  pulse: number;
  label: string;
}

interface SynapseItem {
  fromIndex: number;
  toIndex: number;
  weight: number;
  pulses: { progress: number; speed: number; opacity: number }[];
}

interface NeuralNetworkCanvasProps {
  className?: string;
  interactive?: boolean;
  showHud?: boolean;
  initialPattern?: NetworkPattern;
  autoMorph?: boolean;
}

const PATTERN_LABELS: Record<NetworkPattern, { name: string; icon: string }> = {
  spread: { name: "Spreading Web", icon: "🕸️" },
  brain: { name: "Neural Brain", icon: "🧠" },
  chip: { name: "AI Microchip", icon: "⚡" },
  globe: { name: "Global Mesh", icon: "🌐" },
  atom: { name: "Energy Core", icon: "⚛️" },
};

const NODE_COUNT = 64;

export default function NeuralNetworkCanvas({
  className = "",
  interactive = true,
  showHud = true,
  initialPattern = "spread",
  autoMorph = false,
}: NeuralNetworkCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  const [activePattern, setActivePattern] = useState<NetworkPattern>(initialPattern);
  const patternRef = useRef<NetworkPattern>(initialPattern);

  useEffect(() => {
    patternRef.current = activePattern;
  }, [activePattern]);

  // Optional auto-morphing loop if autoMorph is enabled
  useEffect(() => {
    if (!autoMorph) return;
    const patterns: NetworkPattern[] = ["spread", "brain", "chip", "globe", "atom"];
    let idx = patterns.indexOf(activePattern);
    const interval = setInterval(() => {
      idx = (idx + 1) % patterns.length;
      setActivePattern(patterns[idx]);
    }, 4000);
    return () => clearInterval(interval);
  }, [autoMorph, activePattern]);

  const [metrics, setMetrics] = useState({
    synapses: 1420,
    accuracy: "99.8%",
    latency: "0.6ms",
  });

  const triggerPulseRef = useRef<(() => void) | null>(null);

  // Helper to compute target (relX, relY) for a node given pattern
  const computeTarget = (idx: number, total: number, pattern: NetworkPattern, time: number): { relX: number; relY: number } => {
    const cx = 0.5;
    const cy = 0.46;

    if (pattern === "spread") {
      // 5-layer grid mesh spreading across screen
      const cols = 5;
      const rows = Math.ceil(total / cols);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const rx = 0.12 + (col / (cols - 1)) * 0.76;
      const ry = 0.14 + (row / (rows - 1)) * 0.72;
      return { relX: rx, relY: ry };
    }

    if (pattern === "brain") {
      // Neural Brain silhouette (left & right hemispheres, stem, cortex fold)
      if (idx < 26) {
        // Left hemisphere lobe
        const t = (idx / 26) * Math.PI * 1.8 - Math.PI * 0.9;
        const r = 0.22 * (1 + 0.22 * Math.sin(3 * t));
        return {
          relX: cx - 0.08 + Math.cos(t) * r * 0.85,
          relY: cy + Math.sin(t) * r * 0.95,
        };
      } else if (idx < 52) {
        // Right hemisphere lobe
        const t = ((idx - 26) / 26) * Math.PI * 1.8 - Math.PI * 0.9;
        const r = 0.22 * (1 + 0.22 * Math.sin(3 * t));
        return {
          relX: cx + 0.08 + Math.cos(t) * r * 0.85,
          relY: cy + Math.sin(t) * r * 0.95,
        };
      } else if (idx < 58) {
        // Brain stem
        const k = (idx - 52) / 6;
        return {
          relX: cx + (k - 0.5) * 0.06,
          relY: cy + 0.18 + k * 0.12,
        };
      } else {
        // Central neural core
        const k = (idx - 58) / 6;
        const ang = k * Math.PI * 2;
        return {
          relX: cx + Math.cos(ang) * 0.06,
          relY: cy - 0.02 + Math.sin(ang) * 0.05,
        };
      }
    }

    if (pattern === "chip") {
      // AI Processor Microchip (central square core, pin traces, corner nodes)
      if (idx < 24) {
        // Outer square perimeter
        const side = Math.floor(idx / 6);
        const pos = (idx % 6) / 5;
        const s = 0.22;
        if (side === 0) return { relX: cx - s + pos * s * 2, relY: cy - s };
        if (side === 1) return { relX: cx + s, relY: cy - s + pos * s * 2 };
        if (side === 2) return { relX: cx + s - pos * s * 2, relY: cy + s };
        return { relX: cx - s, relY: cy + s - pos * s * 2 };
      } else if (idx < 40) {
        // Inner core square
        const side = Math.floor((idx - 24) / 4);
        const pos = ((idx - 24) % 4) / 3;
        const s = 0.11;
        if (side === 0) return { relX: cx - s + pos * s * 2, relY: cy - s };
        if (side === 1) return { relX: cx + s, relY: cy - s + pos * s * 2 };
        if (side === 2) return { relX: cx + s - pos * s * 2, relY: cy + s };
        return { relX: cx - s, relY: cy + s - pos * s * 2 };
      } else {
        // Bus lines extending outward to chip pins
        const k = idx - 40;
        const ang = (k / 24) * Math.PI * 2;
        const dist = 0.28 + (k % 2) * 0.08;
        return {
          relX: cx + Math.cos(ang) * dist,
          relY: cy + Math.sin(ang) * dist * 0.8,
        };
      }
    }

    if (pattern === "globe") {
      // 3D spinning latitude/longitude globe
      const phi = Math.acos(-1 + (2 * idx) / total);
      const theta = Math.sqrt(total * Math.PI) * phi + time * 0.4;
      const radius = 0.24;
      const gx = radius * Math.cos(theta) * Math.sin(phi);
      const gy = radius * Math.sin(theta) * Math.sin(phi);
      const gz = radius * Math.cos(phi);
      // Project 3D to 2D
      const rotY = time * 0.3;
      const rx3d = gx * Math.cos(rotY) + gz * Math.sin(rotY);
      const ry3d = gy;
      return { relX: cx + rx3d, relY: cy + ry3d };
    }

    if (pattern === "atom") {
      // 3 Intersecting Elliptical Energy Rings + Nucleus
      if (idx < 18) {
        // Ring 1 (Horizontal ellipse)
        const a = (idx / 18) * Math.PI * 2;
        return { relX: cx + Math.cos(a) * 0.28, relY: cy + Math.sin(a) * 0.08 };
      } else if (idx < 36) {
        // Ring 2 (Tilted 60 deg)
        const a = ((idx - 18) / 18) * Math.PI * 2;
        const cos60 = 0.5;
        const sin60 = 0.866;
        const ex = Math.cos(a) * 0.28;
        const ey = Math.sin(a) * 0.08;
        return {
          relX: cx + ex * cos60 - ey * sin60,
          relY: cy + ex * sin60 + ey * cos60,
        };
      } else if (idx < 54) {
        // Ring 3 (Tilted -60 deg)
        const a = ((idx - 36) / 18) * Math.PI * 2;
        const cos60 = 0.5;
        const sin60 = -0.866;
        const ex = Math.cos(a) * 0.28;
        const ey = Math.sin(a) * 0.08;
        return {
          relX: cx + ex * cos60 - ey * sin60,
          relY: cy + ex * sin60 + ey * cos60,
        };
      } else {
        // Nucleus center cluster
        const a = ((idx - 54) / 10) * Math.PI * 2;
        return { relX: cx + Math.cos(a) * 0.04, relY: cy + Math.sin(a) * 0.04 };
      }
    }

    return { relX: cx, relY: cy };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    let nodes: NodeItem[] = [];
    let synapses: SynapseItem[] = [];

    const initNetwork = (w: number, h: number) => {
      nodes = [];
      synapses = [];

      for (let i = 0; i < NODE_COUNT; i++) {
        const layerIdx = i % 5;
        const initialT = computeTarget(i, NODE_COUNT, patternRef.current, 0);

        nodes.push({
          id: `node-${i}`,
          layerIndex: layerIdx,
          relX: initialT.relX,
          relY: initialT.relY,
          targetRelX: initialT.relX,
          targetRelY: initialT.relY,
          x: initialT.relX * w,
          y: initialT.relY * h,
          radius: 3.5 + (i % 3),
          activation: Math.random(),
          pulse: Math.random() * Math.PI * 2,
          label: `N${i + 1}`,
        });
      }

      // Generate structural synapses connecting nearest neighbor nodes
      for (let i = 0; i < NODE_COUNT; i++) {
        const fromNode = nodes[i];
        for (let j = i + 1; j < NODE_COUNT; j++) {
          const toNode = nodes[j];
          const distSq =
            (fromNode.relX - toNode.relX) ** 2 +
            (fromNode.relY - toNode.relY) ** 2;

          // Connect if close enough or structural link
          if (distSq < 0.04 || (i % 5 === j % 5 && Math.abs(i - j) <= 5)) {
            synapses.push({
              fromIndex: i,
              toIndex: j,
              weight: 0.3 + Math.random() * 0.7,
              pulses: [
                {
                  progress: Math.random(),
                  speed: 0.004 + Math.random() * 0.008,
                  opacity: 0.5 + Math.random() * 0.5,
                },
              ],
            });
          }
        }
      }

      setMetrics((prev) => ({ ...prev, synapses: synapses.length * 12 }));
    };

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      initNetwork(width, height);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const spawnPulseBatch = () => {
      synapses.forEach((s) => {
        if (Math.random() < 0.5) {
          s.pulses.push({
            progress: 0,
            speed: 0.01 + Math.random() * 0.015,
            opacity: 0.95,
          });
        }
      });
    };
    triggerPulseRef.current = spawnPulseBatch;

    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      // Subtle cyber grid background
      ctx.strokeStyle = "rgba(37, 99, 235, 0.05)";
      ctx.lineWidth = 1;
      const gridSize = 48;
      for (let gx = 0; gx < width; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      const currentPattern = patternRef.current;
      const mouse = mouseRef.current;

      // Update target positions for nodes & interpolate smoothly
      nodes.forEach((node, idx) => {
        const target = computeTarget(idx, NODE_COUNT, currentPattern, time);
        node.targetRelX = target.relX;
        node.targetRelY = target.relY;

        // Smooth spring ease interpolation towards target position
        node.relX += (node.targetRelX - node.relX) * 0.055;
        node.relY += (node.targetRelY - node.relY) * 0.055;

        // Gentle floating vibration
        const floatY = Math.sin(time * 1.5 + idx * 0.2) * 2;
        const floatX = Math.cos(time * 1.2 + idx * 0.2) * 1.5;

        node.x = node.relX * width + floatX;
        node.y = node.relY * height + floatY;

        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110) {
            const force = (110 - dist) / 110;
            node.x -= (dx / dist) * force * 15;
            node.y -= (dy / dist) * force * 15;
            node.activation = Math.min(1, node.activation + 0.05);
          }
        }
        node.pulse += 0.035;
      });

      // Render Synapse Connections & Signal Pulses
      synapses.forEach((synapse) => {
        const from = nodes[synapse.fromIndex];
        const to = nodes[synapse.toIndex];
        if (!from || !to) return;

        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const dist = Math.hypot(dx, dy);

        // Only draw connections that are reasonably close
        if (dist > Math.max(width, height) * 0.45) return;

        const isHovered =
          mouse.active &&
          (Math.hypot(mouse.x - from.x, mouse.y - from.y) < 90 ||
            Math.hypot(mouse.x - to.x, mouse.y - to.y) < 90);

        const strokeAlpha = isHovered
          ? 0.5 + synapse.weight * 0.4
          : Math.max(0.06, 0.28 - dist / (Math.max(width, height) * 0.5));

        const gradient = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
        gradient.addColorStop(0, `rgba(37, 99, 235, ${strokeAlpha})`);
        gradient.addColorStop(0.5, `rgba(59, 130, 246, ${strokeAlpha * 1.3})`);
        gradient.addColorStop(1, `rgba(147, 197, 253, ${strokeAlpha})`);

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        const controlX = (from.x + to.x) / 2;
        ctx.bezierCurveTo(controlX, from.y, controlX, to.y, to.x, to.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();

        // Render traveling signal pulses
        synapse.pulses.forEach((p) => {
          p.progress += p.speed;
          if (p.progress > 1) {
            p.progress = 0;
            p.opacity = 0.3 + Math.random() * 0.7;
          }

          const t = p.progress;
          const cxP = (from.x + to.x) / 2;
          const px =
            (1 - t) ** 3 * from.x +
            3 * (1 - t) ** 2 * t * cxP +
            3 * (1 - t) * t ** 2 * cxP +
            t ** 3 * to.x;
          const py =
            (1 - t) ** 3 * from.y +
            3 * (1 - t) ** 2 * t * from.y +
            3 * (1 - t) * t ** 2 * to.y +
            t ** 3 * to.y;

          ctx.beginPath();
          ctx.arc(px, py, isHovered ? 3.5 : 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(147, 197, 253, ${p.opacity})`;
          ctx.shadowColor = "#3b82f6";
          ctx.shadowBlur = isHovered ? 12 : 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      });

      // Render Nodes & Glowing Halos
      nodes.forEach((node) => {
        const glowAmount = Math.sin(node.pulse) * 0.3 + 0.7;
        const radius = node.radius * (0.9 + glowAmount * 0.25);

        // Radial glow aura
        const glowGrad = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          radius * 3.5
        );
        glowGrad.addColorStop(0, "rgba(59, 130, 246, 0.45)");
        glowGrad.addColorStop(0.5, "rgba(37, 99, 235, 0.15)");
        glowGrad.addColorStop(1, "rgba(37, 99, 235, 0)");

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();

        // Node circle
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 2;
        ctx.shadowColor = "#2563eb";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        // Inner node core
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = "#2563eb";
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current.active = false;
  };

  const handleTriggerPulse = () => {
    if (triggerPulseRef.current) {
      triggerPulseRef.current();
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-full overflow-hidden select-none bg-slate-950/30 rounded-[var(--radius-image)] ${className}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {showHud && (
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-col gap-3 pointer-events-none bg-gradient-to-t from-background/95 via-background/70 to-transparent">
          {/* Pattern Recombination Control Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
            <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-card/90 border border-border/80 backdrop-blur-md shadow-lg">
              {(Object.keys(PATTERN_LABELS) as NetworkPattern[]).map((pat) => {
                const isActive = activePattern === pat;
                return (
                  <button
                    key={pat}
                    type="button"
                    onClick={() => setActivePattern(pat)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-accent text-accent-foreground shadow-sm font-semibold"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                    }`}
                  >
                    <span>{PATTERN_LABELS[pat].icon}</span>
                    <span>{PATTERN_LABELS[pat].name}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleTriggerPulse}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-md hover:opacity-90 transition-all active:scale-95 cursor-pointer pointer-events-auto"
            >
              <span className="size-2 rounded-full bg-accent animate-ping" />
              Pulse Neural Signal
            </button>
          </div>

          {/* Active Metrics Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-muted-foreground pointer-events-auto pt-1">
            <div className="flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-foreground font-semibold">Active Pattern:</span>
              <span className="text-accent font-medium uppercase tracking-wider">{PATTERN_LABELS[activePattern].name}</span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-1">
                <span className="text-foreground font-semibold">Synapses:</span>
                <span className="text-accent font-medium">{metrics.synapses}</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-foreground font-semibold">Accuracy:</span>
                <span className="text-accent font-medium">{metrics.accuracy}</span>
              </div>
              <div className="hidden sm:flex items-center gap-1">
                <span className="text-foreground font-semibold">Latency:</span>
                <span className="text-accent font-medium">{metrics.latency}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
