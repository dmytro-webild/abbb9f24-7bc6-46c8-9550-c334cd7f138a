"use client";

import { useEffect, useRef, type ReactNode } from "react";

type WakeSettings = typeof ASCII_WAKE_BASE;
type WakePreset = "inkRamp" | "dotMatrix" | "hexRain" | "syntax";

type GlyphFluidWakeProps = {
  children?: ReactNode;
  preset?: WakePreset;
  ariaLabel?: string;
  className?: string;
};

const ASCII_WAKE_BASE = {
  glyphMode: "density" as "density" | "random",
  charset: " ·:-=+*#%@",
  fontSize: 10,
  cellWidth: 10,
  cellHeight: 14,
  fullDensity: 0.6,
  minDensity: 0.02,
  flickerHz: 0,
  fps: 60,
  maxDpr: 2,
  fluidScale: 0.5,
  diffusion: 1.5,
  diffusionPasses: 4,
  pressurePasses: 8,
  velocityDissipation: 0.25,
  densityDissipation: 0.35,
  buoyancy: 0,
  forceScale: 0.5,
  hoverRadius: 28,
  speedRadius: 0,
  speedRadiusMax: 60,
  strength: 0.9,
  splashRange: 184,
  splashThickness: 100,
  splashSpeed: 720,
  splashEasePower: 2.5,
  splashForce: 60,
  splashForceDecay: 1.2,
  splashDensity: 0.12,
  splashDensityDecay: 2,
  splashWobble: 0.14,
  safeFade: 40,
};

const ASCII_WAKE_PRESETS: Record<WakePreset, WakeSettings> = {
  inkRamp: { ...ASCII_WAKE_BASE, charset: "·:-=+*#%@", minDensity: 0.05, fullDensity: 0.7, hoverRadius: 40, diffusion: 2, velocityDissipation: 0.3, densityDissipation: 0.6 },
  dotMatrix: { ...ASCII_WAKE_BASE, charset: " ·•●", fontSize: 8, cellWidth: 12, cellHeight: 12, fullDensity: 0.7, diffusion: 1.2, hoverRadius: 36, velocityDissipation: 0.3, densityDissipation: 0.3 },
  hexRain: { ...ASCII_WAKE_BASE, glyphMode: "random", charset: "0123456789abcdef", fontSize: 9, cellWidth: 9, cellHeight: 13, fullDensity: 0.4, minDensity: 0.05, flickerHz: 8, hoverRadius: 40, velocityDissipation: 0.3, densityDissipation: 0.9, splashRange: 260 },
  syntax: { ...ASCII_WAKE_BASE, charset: " .,:;=+<>{}#", flickerHz: 3, densityDissipation: 0.3, speedRadius: 0.02, speedRadiusMax: 50 },
};

const CLICK_MOVE_TOLERANCE_PX = 6;
const IDLE_FRAMES_BEFORE_STOP = 60;

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const smoothstep = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

const randomForCell = (cellIndex: number, tick: number) => {
  let value = Math.imul(cellIndex + 1, 374761393) + Math.imul(tick + 1, 668265263);
  value = (value ^ (value >>> 13)) >>> 0;
  return (Math.imul(value, 1274126177) >>> 0) / 4294967296;
};

type Fluid = ReturnType<typeof createFluid>;

const createFluid = (width: number, height: number) => {
  const size = width * height;
  const field = () => new Float32Array(size);
  return { width, height, size, velocityX: field(), velocityY: field(), scratchX: field(), scratchY: field(), density: field(), scratchDensity: field(), pressure: field(), divergence: field() };
};

const sampleBilinear = (field: Float32Array, x: number, y: number, width: number, height: number) => {
  const fx = clamp(x, 0, width - 1);
  const fy = clamp(y, 0, height - 1);
  const x0 = Math.floor(fx);
  const y0 = Math.floor(fy);
  const x1 = Math.min(width - 1, x0 + 1);
  const y1 = Math.min(height - 1, y0 + 1);
  const tx = fx - x0;
  const ty = fy - y0;
  const topRow = y0 * width;
  const bottomRow = y1 * width;
  const top = field[topRow + x0] + (field[topRow + x1] - field[topRow + x0]) * tx;
  const bottom = field[bottomRow + x0] + (field[bottomRow + x1] - field[bottomRow + x0]) * tx;
  return top + (bottom - top) * ty;
};

const diffuse = (target: Float32Array, source: Float32Array, rate: number, passes: number, width: number, height: number) => {
  target.set(source);
  if (rate <= 0 || passes <= 0) return;
  const weight = 1 / (1 + 4 * rate);
  for (let pass = 0; pass < passes; pass++) {
    for (let y = 0; y < height; y++) {
      const row = y * width;
      const rowUp = Math.max(0, y - 1) * width;
      const rowDown = Math.min(height - 1, y + 1) * width;
      for (let x = 0; x < width; x++) {
        const left = row + Math.max(0, x - 1);
        const right = row + Math.min(width - 1, x + 1);
        const neighbours = target[left] + target[right] + target[rowUp + x] + target[rowDown + x];
        target[row + x] = (source[row + x] + rate * neighbours) * weight;
      }
    }
  }
};

const project = (velocityX: Float32Array, velocityY: Float32Array, pressure: Float32Array, divergence: Float32Array, passes: number, width: number, height: number) => {
  if (passes <= 0) return;
  for (let y = 0; y < height; y++) {
    const row = y * width;
    const rowUp = Math.max(0, y - 1) * width;
    const rowDown = Math.min(height - 1, y + 1) * width;
    for (let x = 0; x < width; x++) {
      const left = row + Math.max(0, x - 1);
      const right = row + Math.min(width - 1, x + 1);
      divergence[row + x] = -0.5 * (velocityX[right] - velocityX[left] + velocityY[rowDown + x] - velocityY[rowUp + x]);
      pressure[row + x] = 0;
    }
  }
  for (let pass = 0; pass < passes; pass++) {
    for (let y = 0; y < height; y++) {
      const row = y * width;
      const rowUp = Math.max(0, y - 1) * width;
      const rowDown = Math.min(height - 1, y + 1) * width;
      for (let x = 0; x < width; x++) {
        const left = row + Math.max(0, x - 1);
        const right = row + Math.min(width - 1, x + 1);
        const neighbours = pressure[left] + pressure[right] + pressure[rowUp + x] + pressure[rowDown + x];
        pressure[row + x] = (divergence[row + x] + neighbours) / 4;
      }
    }
  }
  for (let y = 0; y < height; y++) {
    const row = y * width;
    const rowUp = Math.max(0, y - 1) * width;
    const rowDown = Math.min(height - 1, y + 1) * width;
    for (let x = 0; x < width; x++) {
      const left = row + Math.max(0, x - 1);
      const right = row + Math.min(width - 1, x + 1);
      velocityX[row + x] -= 0.5 * (pressure[right] - pressure[left]);
      velocityY[row + x] -= 0.5 * (pressure[rowDown + x] - pressure[rowUp + x]);
    }
  }
};

const advect = (target: Float32Array, source: Float32Array, velocityX: Float32Array, velocityY: Float32Array, seconds: number, width: number, height: number) => {
  for (let y = 0; y < height; y++) {
    const row = y * width;
    for (let x = 0; x < width; x++) {
      const index = row + x;
      target[index] = sampleBilinear(source, x - velocityX[index] * seconds, y - velocityY[index] * seconds, width, height);
    }
  }
};

const stepFluid = (fluid: Fluid, seconds: number, settings: WakeSettings) => {
  const { width, height, size } = fluid;
  const dt = Math.min(seconds, 0.1);
  diffuse(fluid.scratchX, fluid.velocityX, settings.diffusion, settings.diffusionPasses, width, height);
  diffuse(fluid.scratchY, fluid.velocityY, settings.diffusion, settings.diffusionPasses, width, height);
  project(fluid.scratchX, fluid.scratchY, fluid.pressure, fluid.divergence, settings.pressurePasses, width, height);
  advect(fluid.velocityX, fluid.scratchX, fluid.scratchX, fluid.scratchY, dt, width, height);
  advect(fluid.velocityY, fluid.scratchY, fluid.scratchX, fluid.scratchY, dt, width, height);
  project(fluid.velocityX, fluid.velocityY, fluid.pressure, fluid.divergence, settings.pressurePasses, width, height);
  fluid.scratchDensity.set(fluid.density);
  advect(fluid.density, fluid.scratchDensity, fluid.velocityX, fluid.velocityY, dt, width, height);
  const velocityKeep = Math.exp(-settings.velocityDissipation * dt);
  const densityKeep = Math.exp(-settings.densityDissipation * dt);
  const lift = settings.buoyancy * dt;
  for (let i = 0; i < size; i++) {
    fluid.velocityX[i] *= velocityKeep;
    fluid.velocityY[i] = fluid.velocityY[i] * velocityKeep - lift * fluid.density[i];
    fluid.density[i] *= densityKeep;
  }
};

const addToFluid = (fluid: Fluid, x: number, y: number, radius: number, forceX: number, forceY: number, densityAmount: number) => {
  if (radius <= 0) return;
  const { width, height } = fluid;
  const minX = Math.max(0, Math.floor(x - radius));
  const maxX = Math.min(width - 1, Math.ceil(x + radius));
  const minY = Math.max(0, Math.floor(y - radius));
  const maxY = Math.min(height - 1, Math.ceil(y + radius));
  for (let cellY = minY; cellY <= maxY; cellY++) {
    for (let cellX = minX; cellX <= maxX; cellX++) {
      const distance = Math.hypot(cellX - x, cellY - y);
      if (distance > radius) continue;
      const falloff = smoothstep(1 - distance / radius);
      const index = cellY * width + cellX;
      fluid.velocityX[index] += forceX * falloff;
      fluid.velocityY[index] += forceY * falloff;
      fluid.density[index] += densityAmount * falloff;
    }
  }
};

type Splash = { x: number; y: number; maxRadius: number; thickness: number; duration: number; start: number; seed: number };

const applySplashRing = (fluid: Fluid, splash: Splash, now: number, current: WakeSettings) => {
  const elapsed = now - splash.start;
  const progress = clamp(elapsed / splash.duration, 0, 1);
  const radius = Math.pow(progress, 1 / current.splashEasePower) * splash.maxRadius;
  const alpha = 1 - progress;
  if (alpha <= 0 || radius <= 0) return true;
  const { width, height } = fluid;
  const minRadius = Math.max(0, radius - splash.thickness);
  const maxRadius = radius + splash.thickness;
  const minX = Math.max(0, Math.floor(splash.x - maxRadius));
  const maxX = Math.min(width - 1, Math.ceil(splash.x + maxRadius));
  const minY = Math.max(0, Math.floor(splash.y - maxRadius));
  const maxY = Math.min(height - 1, Math.ceil(splash.y + maxRadius));
  const pushForce = current.splashForce * Math.pow(alpha, current.splashForceDecay);
  const densityAmount = current.splashDensity * Math.pow(alpha, current.splashDensityDecay);
  for (let cellY = minY; cellY <= maxY; cellY++) {
    for (let cellX = minX; cellX <= maxX; cellX++) {
      const dx = cellX - splash.x;
      const dy = cellY - splash.y;
      const distance = Math.hypot(dx, dy);
      if (distance < minRadius || distance > maxRadius || distance <= 0.0001) continue;
      const position = Math.abs(distance - radius) / splash.thickness;
      const ringFalloff = Math.cos(position * Math.PI * 0.5);
      const angle = Math.atan2(dy, dx);
      const wobble = 1 + Math.sin(angle * 6 + splash.seed) * current.splashWobble;
      const falloff = ringFalloff * wobble;
      const normalX = dx / distance;
      const normalY = dy / distance;
      const index = cellY * width + cellX;
      fluid.velocityX[index] += normalX * pushForce * falloff;
      fluid.velocityY[index] += normalY * pushForce * falloff;
      fluid.density[index] += densityAmount * falloff;
    }
  }
  return false;
};

type PointerState = { x: number; y: number; time: number; lastX: number; lastY: number; lastTime: number };

const asciiWake = (root: HTMLElement, canvas: HTMLCanvasElement, current: WakeSettings) => {
  const context = canvas.getContext("2d");
  if (!context) return () => {};
  let animationFrameId = 0;
  let isIdle = true;
  let idleFrameCounter = 0;
  let isDestroyed = false;
  let inView = true;
  let fluid: Fluid | null = null;
  let splashes: Splash[] = [];
  let pointer: PointerState | null = null;
  let press: { x: number; y: number; pointerId: number } | null = null;
  let cachedRect: DOMRect | null = null;
  let dpr = 1;
  let layout = { widthCss: 0, heightCss: 0, cols: 0, rows: 0 };
  let tick = 0;
  let lastFrameTime = performance.now();
  let atlasCanvas: HTMLCanvasElement | null = null;
  let atlasGlyphWidth = 0;
  let atlasGlyphHeight = 0;
  let atlasMetricsKey = "";

  const readCanvasRect = () => {
    if (!cachedRect) cachedRect = canvas.getBoundingClientRect();
    return cachedRect;
  };
  const forgetCanvasRect = () => {
    cachedRect = null;
  };

  const measure = () => {
    const rect = readCanvasRect();
    dpr = Math.min(window.devicePixelRatio || 1, current.maxDpr);
    layout = {
      widthCss: rect.width,
      heightCss: rect.height,
      cols: Math.max(1, Math.floor(rect.width / current.cellWidth)),
      rows: Math.max(1, Math.floor(rect.height / current.cellHeight)),
    };
    canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const fluidW = Math.max(1, Math.floor(layout.cols * current.fluidScale));
    const fluidH = Math.max(1, Math.floor(layout.rows * current.fluidScale));
    if (!fluid || fluid.width !== fluidW || fluid.height !== fluidH) {
      fluid = createFluid(fluidW, fluidH);
    }
  };

  const rebuildAtlasIfStyleChanged = () => {
    const computed = getComputedStyle(root);
    const color = computed.color;
    const font = `${current.fontSize * dpr}px ${computed.fontFamily || "monospace"}`;
    const key = `${color}|${font}|${current.charset}`;
    if (key === atlasMetricsKey) return;
    atlasMetricsKey = key;
    atlasGlyphWidth = Math.ceil(current.cellWidth * dpr);
    atlasGlyphHeight = Math.ceil(current.cellHeight * dpr);
    const totalGlyphs = current.charset.length;

    atlasCanvas = document.createElement("canvas");
    atlasCanvas.width = atlasGlyphWidth * totalGlyphs;
    atlasCanvas.height = atlasGlyphHeight;
    const ctx = atlasCanvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < totalGlyphs; i++) {
      ctx.fillText(current.charset[i], i * atlasGlyphWidth + atlasGlyphWidth / 2, atlasGlyphHeight / 2);
    }
  };

  const renderGrid = () => {
    if (!fluid || !atlasCanvas) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    const { cols, rows, widthCss, heightCss } = layout;
    const charCount = current.charset.length;
    const isRandom = current.glyphMode === "random";
    const flicker = current.flickerHz > 0 && Math.sin(tick * 0.1 * current.flickerHz) > 0.8;
    const fluidScaleX = fluid.width / cols;
    const fluidScaleY = fluid.height / rows;

    for (let r = 0; r < rows; r++) {
      const cellCenterYCss = (r + 0.5) * current.cellHeight;
      const fluidY = r * fluidScaleY;
      for (let c = 0; c < cols; c++) {
        const cellCenterXCss = (c + 0.5) * current.cellWidth;
        const fluidX = c * fluidScaleX;
        let den = sampleBilinear(fluid.density, fluidX, fluidY, fluid.width, fluid.height);
        if (current.safeFade > 0) {
          const edgeDist = Math.min(cellCenterXCss, widthCss - cellCenterXCss, cellCenterYCss, heightCss - cellCenterYCss);
          if (edgeDist < current.safeFade) den *= smoothstep(edgeDist / current.safeFade);
        }
        if (den < current.minDensity) continue;
        let charIndex = 0;
        if (isRandom) {
          charIndex = Math.floor(randomForCell(r * cols + c, flicker ? tick : 0) * charCount);
        } else {
          charIndex = Math.floor(clamp((den - current.minDensity) / (current.fullDensity - current.minDensity), 0, 0.999) * charCount);
        }
        const srcX = charIndex * atlasGlyphWidth;
        const destX = Math.floor(c * current.cellWidth * dpr);
        const destY = Math.floor(r * current.cellHeight * dpr);
        context.drawImage(atlasCanvas, srcX, 0, atlasGlyphWidth, atlasGlyphHeight, destX, destY, atlasGlyphWidth, atlasGlyphHeight);
      }
    }
  };

  const drawFrame = (now: number) => {
    if (isDestroyed || !inView) return;
    const seconds = Math.min(0.05, (now - lastFrameTime) / 1000);
    lastFrameTime = now;
    tick++;

    if (fluid) {
      if (splashes.length > 0) splashes = splashes.filter((splash) => !applySplashRing(fluid!, splash, now, current));
      stepFluid(fluid, seconds, current);
      let totalDensity = 0;
      for (let i = 0; i < fluid.size; i++) totalDensity += fluid.density[i];
      if (totalDensity < 0.001 && splashes.length === 0 && !pointer) {
        idleFrameCounter++;
        if (idleFrameCounter > IDLE_FRAMES_BEFORE_STOP) {
          isIdle = true;
          context.clearRect(0, 0, canvas.width, canvas.height);
          return;
        }
      } else {
        idleFrameCounter = 0;
      }
    }

    rebuildAtlasIfStyleChanged();
    renderGrid();
    animationFrameId = requestAnimationFrame(drawFrame);
  };

  const wake = () => {
    if (!isIdle || isDestroyed || !inView) return;
    isIdle = false;
    idleFrameCounter = 0;
    lastFrameTime = performance.now();
    cancelAnimationFrame(animationFrameId);
    animationFrameId = requestAnimationFrame(drawFrame);
  };

  const pause = () => {
    isIdle = true;
    cancelAnimationFrame(animationFrameId);
  };

  const pointerAt = (x: number, y: number, time: number) => {
    if (!fluid) return;
    const scaleX = fluid.width / layout.widthCss;
    const scaleY = fluid.height / layout.heightCss;
    const fluidX = x * scaleX;
    const fluidY = y * scaleY;
    if (!pointer) {
      pointer = { x: fluidX, y: fluidY, time, lastX: fluidX, lastY: fluidY, lastTime: time };
    } else {
      pointer.lastX = pointer.x;
      pointer.lastY = pointer.y;
      pointer.lastTime = pointer.time;
      pointer.x = fluidX;
      pointer.y = fluidY;
      pointer.time = time;
    }
    const dt = Math.max(0.001, (pointer.time - pointer.lastTime) / 1000);
    const speed = Math.hypot(pointer.x - pointer.lastX, pointer.y - pointer.lastY) / dt;
    let radius = current.hoverRadius * Math.min(scaleX, scaleY);
    if (current.speedRadius > 0) {
      radius = clamp(radius + speed * current.speedRadius, radius, current.speedRadiusMax * Math.min(scaleX, scaleY));
    }
    const forceX = ((pointer.x - pointer.lastX) / dt) * current.forceScale;
    const forceY = ((pointer.y - pointer.lastY) / dt) * current.forceScale;
    addToFluid(fluid, fluidX, fluidY, radius, forceX, forceY, current.strength);
    wake();
  };

  const splashAt = (x: number, y: number, time: number) => {
    if (!fluid) return;
    const scaleX = fluid.width / layout.widthCss;
    const scaleY = fluid.height / layout.heightCss;
    const farthestCorner = Math.max(Math.hypot(x, y), Math.hypot(layout.widthCss - x, y), Math.hypot(x, layout.heightCss - y), Math.hypot(layout.widthCss - x, layout.heightCss - y));
    const rangePx = Math.min(current.splashRange, farthestCorner);
    if (rangePx <= 0) return;
    const fluidScale = Math.min(scaleX, scaleY);
    splashes.push({ x: x * scaleX, y: y * scaleY, maxRadius: rangePx * fluidScale, thickness: Math.max(1, current.splashThickness * fluidScale), duration: Math.max(60, (rangePx / current.splashSpeed) * 1000), start: time, seed: Math.random() * 1000 });
    wake();
  };

  const localPoint = (event: PointerEvent) => {
    const rect = readCanvasRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerMove = (event: PointerEvent) => {
    const point = localPoint(event);
    pointerAt(point.x, point.y, event.timeStamp);
  };

  const handlePointerDown = (event: PointerEvent) => {
    pointer = null;
    press = { ...localPoint(event), pointerId: event.pointerId };
  };

  const handlePointerUp = (event: PointerEvent) => {
    if (!press || press.pointerId !== event.pointerId) return;
    const point = localPoint(event);
    const moved = Math.hypot(point.x - press.x, point.y - press.y);
    press = null;
    if (moved < CLICK_MOVE_TOLERANCE_PX) splashAt(point.x, point.y, event.timeStamp);
  };

  const handleVisibilityChange = () => {
    if (document.hidden) pause();
    else if (!isIdle) wake();
  };

  measure();
  rebuildAtlasIfStyleChanged();

  const resizeObserver = new ResizeObserver(() => {
    measure();
    if (!isIdle) wake();
  });
  const viewObserver = new IntersectionObserver((entries) => {
    inView = entries.some((entry) => entry.isIntersecting);
    if (!inView) pause();
    else if (!isIdle) wake();
  });
  const themeObserver = new MutationObserver(rebuildAtlasIfStyleChanged);

  resizeObserver.observe(canvas);
  viewObserver.observe(canvas);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("pointerdown", handlePointerDown, { passive: true });
  window.addEventListener("pointerup", handlePointerUp, { passive: true });
  window.addEventListener("pointercancel", handlePointerUp, { passive: true });
  window.addEventListener("scroll", forgetCanvasRect, { passive: true, capture: true });
  window.addEventListener("resize", forgetCanvasRect);
  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    isDestroyed = true;
    pause();
    context.clearRect(0, 0, canvas.width, canvas.height);
    resizeObserver.disconnect();
    viewObserver.disconnect();
    themeObserver.disconnect();
    window.removeEventListener("pointermove", handlePointerMove);
    window.removeEventListener("pointerdown", handlePointerDown);
    window.removeEventListener("pointerup", handlePointerUp);
    window.removeEventListener("pointercancel", handlePointerUp);
    window.removeEventListener("scroll", forgetCanvasRect, { capture: true });
    window.removeEventListener("resize", forgetCanvasRect);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
};

const GlyphFluidWake = ({ children, preset = "hexRain", ariaLabel, className = "" }: GlyphFluidWakeProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const destroy = asciiWake(root, canvas, ASCII_WAKE_PRESETS[preset]);
    return () => destroy?.();
  }, [preset]);

  return (
    <section ref={rootRef} aria-label={ariaLabel} data-ascii-cursor="" className={`relative isolate overflow-hidden ${className}`}>
      <canvas ref={canvasRef} data-ascii-cursor-canvas="" aria-hidden="true" className="pointer-events-none absolute inset-0 z-[0] h-full w-full font-[family-name:var(--font-label,ui-monospace)] text-current opacity-80" />
      <div className="relative z-10 w-full h-full">{children}</div>
    </section>
  );
};

export default GlyphFluidWake;
