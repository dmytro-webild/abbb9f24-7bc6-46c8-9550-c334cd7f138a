import { useEffect, useRef, useState } from "react";
import type { NetworkPattern } from "./NeuralNetworkCanvas";

interface NodeItem {
  id: string;
  relX: number;
  relY: number;
  targetRelX: number;
  targetRelY: number;
  x: number;
  y: number;
  radius: number;
  pulse: number;
}

interface SynapseItem {
  fromIndex: number;
  toIndex: number;
  weight: number;
  pulses: { progress: number; speed: number; opacity: number }[];
}

const TOTAL_NODES = 72;

export default function FullSiteNeuralBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activePattern, setActivePattern] = useState<NetworkPattern>("spread");
  const patternRef = useRef<NetworkPattern>("spread");

  useEffect(() => {
    patternRef.current = activePattern;
  }, [activePattern]);

  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  // Scroll listener to morph pattern across website sections
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      const progress = Math.min(1, Math.max(0, window.scrollY / scrollHeight));

      let nextPattern: NetworkPattern = "spread";
      if (progress < 0.22) {
        nextPattern = "spread";
      } else if (progress < 0.42) {
        nextPattern = "brain";
      } else if (progress < 0.62) {
        nextPattern = "chip";
      } else if (progress < 0.82) {
        nextPattern = "globe";
      } else {
        nextPattern = "atom";
      }

      if (patternRef.current !== nextPattern) {
        setActivePattern(nextPattern);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Compute pattern relative coordinates across full viewport
  const computeTarget = (idx: number, total: number, pattern: NetworkPattern, time: number): { relX: number; relY: number } => {
    const cx = 0.5;
    const cy = 0.5;

    if (pattern === "spread") {
      // Wide network mesh distributed across full website background
      const cols = 8;
      const rows = Math.ceil(total / cols);
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const rx = 0.05 + (col / (cols - 1)) * 0.9;
      const ry = 0.06 + (row / (rows - 1)) * 0.88;
      return { relX: rx, relY: ry };
    }

    if (pattern === "brain") {
      // Recombines into giant Neural Brain Silhouette
      if (idx < 30) {
        const t = (idx / 30) * Math.PI * 1.8 - Math.PI * 0.9;
        const r = 0.28 * (1 + 0.2 * Math.sin(3 * t));
        return {
          relX: cx - 0.12 + Math.cos(t) * r * 0.85,
          relY: cy + Math.sin(t) * r * 0.95,
        };
      } else if (idx < 60) {
        const t = ((idx - 30) / 30) * Math.PI * 1.8 - Math.PI * 0.9;
        const r = 0.28 * (1 + 0.2 * Math.sin(3 * t));
        return {
          relX: cx + 0.12 + Math.cos(t) * r * 0.85,
          relY: cy + Math.sin(t) * r * 0.95,
        };
      } else {
        const k = (idx - 60) / 12;
        return {
          relX: cx + (k - 0.5) * 0.1,
          relY: cy + 0.22 + k * 0.15,
        };
      }
    }

    if (pattern === "chip") {
      // Recombines into AI Microchip Circuit
      if (idx < 28) {
        const side = Math.floor(idx / 7);
        const pos = (idx % 7) / 6;
        const s = 0.26;
        if (side === 0) return { relX: cx - s + pos * s * 2, relY: cy - s };
        if (side === 1) return { relX: cx + s, relY: cy - s + pos * s * 2 };
        if (side === 2) return { relX: cx + s - pos * s * 2, relY: cy + s };
        return { relX: cx - s, relY: cy + s - pos * s * 2 };
      } else if (idx < 48) {
        const side = Math.floor((idx - 28) / 5);
        const pos = ((idx - 28) % 5) / 4;
        const s = 0.13;
        if (side === 0) return { relX: cx - s + pos * s * 2, relY: cy - s };
        if (side === 1) return { relX: cx + s, relY: cy - s + pos * s * 2 };
        if (side === 2) return { relX: cx + s - pos * s * 2, relY: cy + s };
        return { relX: cx - s, relY: cy + s - pos * s * 2 };
      } else {
        const k = idx - 48;
        const ang = (k / 24) * Math.PI * 2;
        const dist = 0.34 + (k % 2) * 0.08;
        return {
          relX: cx + Math.cos(ang) * dist,
          relY: cy + Math.sin(ang) * dist * 0.8,
        };
      }
    }

    if (pattern === "globe") {
      // Recombines into Global Connected Node Sphere
      const phi = Math.acos(-1 + (2 * idx) / total);
      const theta = Math.sqrt(total * Math.PI) * phi + time * 0.3;
      const radius = 0.3;
      const gx = radius * Math.cos(theta) * Math.sin(phi);
      const gy = radius * Math.sin(theta) * Math.sin(phi);
      const gz = radius * Math.cos(phi);
      const rotY = time * 0.25;
      const rx3d = gx * Math.cos(rotY) + gz * Math.sin(rotY);
      const ry3d = gy;
      return { relX: cx + rx3d, relY: cy + ry3d };
    }

    if (pattern === "atom") {
      // Recombines into AI Energy Core Ellipses
      if (idx < 22) {
        const a = (idx / 22) * Math.PI * 2;
        return { relX: cx + Math.cos(a) * 0.34, relY: cy + Math.sin(a) * 0.1 };
      } else if (idx < 44) {
        const a = ((idx - 22) / 22) * Math.PI * 2;
        const ex = Math.cos(a) * 0.34;
        const ey = Math.sin(a) * 0.1;
        return { relX: cx + ex * 0.5 - ey * 0.866, relY: cy + ex * 0.866 + ey * 0.5 };
      } else if (idx < 66) {
        const a = ((idx - 44) / 22) * Math.PI * 2;
        const ex = Math.cos(a) * 0.34;
        const ey = Math.sin(a) * 0.1;
        return { relX: cx + ex * 0.5 + ey * 0.866, relY: cy - ex * 0.866 + ey * 0.5 };
      } else {
        const a = ((idx - 66) / 6) * Math.PI * 2;
        return { relX: cx + Math.cos(a) * 0.05, relY: cy + Math.sin(a) * 0.05 };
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

    let animId: number;
    let width = 0;
    let height = 0;

    let nodes: NodeItem[] = [];
    let synapses: SynapseItem[] = [];

    const initNetwork = (w: number, h: number) => {
      nodes = [];
      synapses = [];

      for (let i = 0; i < TOTAL_NODES; i++) {
        const target = computeTarget(i, TOTAL_NODES, patternRef.current, 0);
        nodes.push({
          id: `full-node-${i}`,
          relX: target.relX,
          relY: target.relY,
          targetRelX: target.relX,
          targetRelY: target.relY,
          x: target.relX * w,
          y: target.relY * h,
          radius: 2 + (i % 3) * 0.8,
          pulse: Math.random() * Math.PI * 2,
        });
      }

      for (let i = 0; i < TOTAL_NODES; i++) {
        for (let j = i + 1; j < TOTAL_NODES; j++) {
          const dx = nodes[i].relX - nodes[j].relX;
          const dy = nodes[i].relY - nodes[j].relY;
          if (dx * dx + dy * dy < 0.035) {
            synapses.push({
              fromIndex: i,
              toIndex: j,
              weight: 0.2 + Math.random() * 0.8,
              pulses: [
                {
                  progress: Math.random(),
                  speed: 0.003 + Math.random() * 0.006,
                  opacity: 0.4 + Math.random() * 0.5,
                },
              ],
            });
          }
        }
      }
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

    const handlePointerMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      const currentPattern = patternRef.current;
      const mouse = mouseRef.current;

      nodes.forEach((node, idx) => {
        const target = computeTarget(idx, TOTAL_NODES, currentPattern, time);
        node.targetRelX = target.relX;
        node.targetRelY = target.relY;

        node.relX += (node.targetRelX - node.relX) * 0.045;
        node.relY += (node.targetRelY - node.relY) * 0.045;

        const floatY = Math.sin(time * 1.2 + idx * 0.15) * 2.5;
        const floatX = Math.cos(time * 0.9 + idx * 0.15) * 1.8;

        node.x = node.relX * width + floatX;
        node.y = node.relY * height + floatY;

        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const force = (130 - dist) / 130;
            node.x -= (dx / dist) * force * 18;
            node.y -= (dy / dist) * force * 18;
          }
        }
        node.pulse += 0.03;
      });

      // Render Synapses
      synapses.forEach((synapse) => {
        const from = nodes[synapse.fromIndex];
        const to = nodes[synapse.toIndex];
        if (!from || !to) return;

        const dist = Math.hypot(to.x - from.x, to.y - from.y);
        if (dist > Math.max(width, height) * 0.4) return;

        const alpha = Math.max(0.03, 0.22 - dist / (Math.max(width, height) * 0.45));

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        synapse.pulses.forEach((p) => {
          p.progress += p.speed;
          if (p.progress > 1) {
            p.progress = 0;
            p.opacity = 0.3 + Math.random() * 0.6;
          }

          const px = from.x + (to.x - from.x) * p.progress;
          const py = from.y + (to.y - from.y) * p.progress;

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(147, 197, 253, ${p.opacity})`;
          ctx.shadowColor = "#3b82f6";
          ctx.shadowBlur = 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      });

      // Render Nodes
      nodes.forEach((node) => {
        const glowAmount = Math.sin(node.pulse) * 0.3 + 0.7;
        const r = node.radius * (0.9 + glowAmount * 0.2);

        ctx.beginPath();
        ctx.arc(node.x, node.y, r * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(37, 99, 235, 0.15)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 1.5;
        ctx.shadowColor = "#2563eb";
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handlePointerMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-60 sm:opacity-75 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block size-full" />
    </div>
  );
}
