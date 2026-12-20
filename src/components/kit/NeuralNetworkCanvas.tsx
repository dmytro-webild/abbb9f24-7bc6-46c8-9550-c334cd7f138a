import { useEffect, useRef, useState } from "react";

interface NodeItem {
  id: string;
  layerIndex: number;
  relX: number;
  relY: number;
  x: number;
  y: number;
  radius: number;
  activation: number;
  pulse: number;
  label: string;
}

interface SynapseItem {
  from: NodeItem;
  to: NodeItem;
  weight: number;
  pulses: { progress: number; speed: number; opacity: number }[];
}

interface NeuralNetworkCanvasProps {
  className?: string;
  interactive?: boolean;
  showHud?: boolean;
}

export default function NeuralNetworkCanvas({
  className = "",
  interactive = true,
  showHud = true,
}: NeuralNetworkCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  const [activeMetrics] = useState({
    synapses: 1248,
    accuracy: "99.4%",
    latency: "0.8ms",
  });

  const triggerPulseRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const layersConfig = [
      { name: "Input Layer", count: 5, labelPrefix: "x" },
      { name: "Dense Layer 01", count: 7, labelPrefix: "h₁" },
      { name: "Attention Layer 02", count: 8, labelPrefix: "h₂" },
      { name: "Latent Representation", count: 6, labelPrefix: "z" },
      { name: "Output Model", count: 4, labelPrefix: "y" },
    ];

    let nodes: NodeItem[] = [];
    let synapses: SynapseItem[] = [];

    const initNetwork = (w: number, h: number) => {
      nodes = [];
      synapses = [];

      const layerSpacing = w / (layersConfig.length + 1);

      layersConfig.forEach((layer, layerIdx) => {
        const x = layerSpacing * (layerIdx + 1);
        const nodeSpacing = h / (layer.count + 1);

        for (let i = 0; i < layer.count; i++) {
          const y = nodeSpacing * (i + 1);
          nodes.push({
            id: `l${layerIdx}-n${i}`,
            layerIndex: layerIdx,
            relX: x / w,
            relY: y / h,
            x,
            y,
            radius: Math.min(w, h) * 0.012 + (i % 2 === 0 ? 2 : 0),
            activation: Math.random(),
            pulse: Math.random() * Math.PI * 2,
            label: `${layer.labelPrefix}${i + 1}`,
          });
        }
      });

      // Connect adjacent layers
      for (let l = 0; l < layersConfig.length - 1; l++) {
        const currentLayerNodes = nodes.filter((n) => n.layerIndex === l);
        const nextLayerNodes = nodes.filter((n) => n.layerIndex === l + 1);

        currentLayerNodes.forEach((fromNode) => {
          nextLayerNodes.forEach((toNode) => {
            if (Math.random() > 0.15) {
              synapses.push({
                from: fromNode,
                to: toNode,
                weight: Math.random() * 0.8 + 0.2,
                pulses: [
                  {
                    progress: Math.random(),
                    speed: 0.003 + Math.random() * 0.007,
                    opacity: 0.4 + Math.random() * 0.6,
                  },
                ],
              });
            }
          });
        });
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

    const spawnPulseBatch = () => {
      synapses.forEach((s) => {
        if (Math.random() < 0.4) {
          s.pulses.push({
            progress: 0,
            speed: 0.008 + Math.random() * 0.012,
            opacity: 0.9,
          });
        }
      });
    };
    triggerPulseRef.current = spawnPulseBatch;

    let time = 0;

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Background subtle grid
      ctx.strokeStyle = "rgba(37, 99, 235, 0.06)";
      ctx.lineWidth = 1;
      const gridSize = 40;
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

      const mouse = mouseRef.current;

      nodes.forEach((node) => {
        const floatY = Math.sin(time + node.x * 0.05 + node.y * 0.05) * 3;
        const floatX = Math.cos(time * 0.8 + node.y * 0.05) * 2;
        node.x = node.relX * width + floatX;
        node.y = node.relY * height + floatY;

        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            node.activation = Math.min(1, node.activation + 0.08);
          }
        }
        node.pulse += 0.03;
      });

      // Draw Synapses
      synapses.forEach((synapse) => {
        const { from, to, weight } = synapse;

        const isHovered =
          mouse.active &&
          (Math.hypot(mouse.x - from.x, mouse.y - from.y) < 100 ||
            Math.hypot(mouse.x - to.x, mouse.y - to.y) < 100);

        const strokeAlpha = isHovered
          ? 0.5 + weight * 0.4
          : 0.12 + weight * 0.2;

        const gradient = ctx.createLinearGradient(from.x, from.y, to.x, to.y);
        gradient.addColorStop(0, `rgba(37, 99, 235, ${strokeAlpha})`);
        gradient.addColorStop(0.5, `rgba(59, 130, 246, ${strokeAlpha * 1.2})`);
        gradient.addColorStop(1, `rgba(147, 197, 253, ${strokeAlpha})`);

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        const controlX = (from.x + to.x) / 2;
        ctx.bezierCurveTo(controlX, from.y, controlX, to.y, to.x, to.y);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();

        synapse.pulses.forEach((p) => {
          p.progress += p.speed;
          if (p.progress > 1) {
            p.progress = 0;
            p.opacity = 0.3 + Math.random() * 0.6;
          }

          const t = p.progress;
          const cx = (from.x + to.x) / 2;
          const px =
            (1 - t) * (1 - t) * (1 - t) * from.x +
            3 * (1 - t) * (1 - t) * t * cx +
            3 * (1 - t) * t * t * cx +
            t * t * t * to.x;
          const py =
            (1 - t) * (1 - t) * (1 - t) * from.y +
            3 * (1 - t) * (1 - t) * t * from.y +
            3 * (1 - t) * t * t * to.y +
            t * t * t * to.y;

          ctx.beginPath();
          ctx.arc(px, py, isHovered ? 3.5 : 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(147, 197, 253, ${p.opacity})`;
          ctx.shadowColor = "#3b82f6";
          ctx.shadowBlur = isHovered ? 12 : 6;
          ctx.fill();
          ctx.shadowBlur = 0;
        });
      });

      // Draw Nodes
      nodes.forEach((node) => {
        const glowAmount = Math.sin(node.pulse) * 0.3 + 0.7;
        const radius = node.radius * (0.9 + glowAmount * 0.2);

        const glowGrad = ctx.createRadialGradient(
          node.x,
          node.y,
          0,
          node.x,
          node.y,
          radius * 3
        );
        glowGrad.addColorStop(0, "rgba(59, 130, 246, 0.4)");
        glowGrad.addColorStop(0.5, "rgba(37, 99, 235, 0.15)");
        glowGrad.addColorStop(1, "rgba(37, 99, 235, 0)");

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 3, 0, Math.PI * 2);
        ctx.fillStyle = glowGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#2563eb";
        ctx.lineWidth = 2.5;
        ctx.shadowColor = "#2563eb";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.stroke();
        ctx.shadowBlur = 0;

        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 0.4, 0, Math.PI * 2);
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
      className={`relative w-full h-full overflow-hidden select-none bg-slate-950/20 rounded-[var(--radius-image)] ${className}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />

      {showHud && (
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-3 pointer-events-none bg-gradient-to-t from-background/90 via-background/50 to-transparent">
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={handleTriggerPulse}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground shadow-md hover:opacity-90 transition-all active:scale-95 cursor-pointer"
            >
              <span className="size-2 rounded-full bg-accent animate-ping" />
              Pulse Neural Signal
            </button>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 backdrop-blur-md border border-border text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Neural Net: Synapses Active</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 text-xs font-mono text-muted-foreground pointer-events-auto">
            <div className="flex items-center gap-1">
              <span className="text-foreground font-semibold">Synapses:</span>
              <span className="text-accent font-medium">{activeMetrics.synapses}</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-foreground font-semibold">Accuracy:</span>
              <span className="text-accent font-medium">{activeMetrics.accuracy}</span>
            </div>
            <div className="hidden md:flex items-center gap-1">
              <span className="text-foreground font-semibold">Latency:</span>
              <span className="text-accent font-medium">{activeMetrics.latency}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
