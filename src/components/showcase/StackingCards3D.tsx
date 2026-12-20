"use client";

import { useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import "./stackingCards3d.css";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Tone = "card" | "secondary" | "muted" | "tint" | "deep";
export type StackItem = { title: string; description?: string; imageSrc: string; imageAlt?: string; tone?: Tone };
type Action = { text: string; href: string };

type StackingCards3DProps = {
  items: StackItem[];
  label?: string;
  title?: string;
  primaryButton?: Action;
  secondaryButton?: Action;
  layout?: "split" | "media";
  ariaLabel?: string;
  className?: string;
};

const TONES: Record<Tone, string> = {
  card: "bg-background/90 text-foreground border border-border/60 shadow-xl backdrop-blur-md",
  secondary: "bg-sky-50/95 text-sky-950 border border-sky-200 shadow-xl backdrop-blur-md",
  muted: "bg-indigo-50/95 text-indigo-950 border border-indigo-200 shadow-xl backdrop-blur-md",
  tint: "bg-slate-900 text-slate-50 border border-slate-800 shadow-xl",
  deep: "bg-sky-950 text-sky-50 border border-sky-800 shadow-xl",
};
const CYCLE: Tone[] = ["card", "secondary", "muted", "tint", "deep"];

const pad = (n: number) => String(n).padStart(2, "0");

type CardProps = { item: StackItem; index: number; total: number; layout: "split" | "media"; progress: MotionValue<number>; scrubbed: boolean };

const Card = ({ item, index, total, layout, progress, scrubbed }: CardProps) => {
  const last = index === total - 1;
  const span = Math.max(total - 1, 1);
  const t = useTransform(progress, [index / span, (index + 0.9) / span], [0, 1], { clamp: true });
  const transform = useTransform(t, (v) => `perspective(60em) rotateX(${25 * v}deg) scale(${1 - 0.15 * v})`);
  const filter = useTransform(t, (v) => `brightness(${1 - 0.45 * v})`);
  const counter = `${pad(index + 1)} / ${pad(total)}`;

  return (
    <motion.div
      data-stack-away={last ? undefined : ""}
      style={{ "--stack-i": index + 1, ...(scrubbed && !last ? { transform, filter } : {}) } as CSSProperties}
      className={cn(
        "sticky top-[var(--stack-top)] h-[calc(var(--stack-row)-2*var(--stack-top))] origin-bottom overflow-hidden rounded-[var(--radius-card,1.5rem)] will-change-transform",
        TONES[item.tone ?? CYCLE[index % CYCLE.length]],
      )}
    >
      {layout === "split" ? (
        <div className="flex h-full flex-col gap-4 p-6 md:grid md:grid-cols-[2fr_3fr] md:gap-8 md:p-10">
          <div className="flex flex-col gap-4 md:justify-between md:gap-6">
            <span className="inline-flex w-fit rounded-full bg-primary/10 border border-primary/20 px-3 py-1 font-mono text-xs font-semibold tracking-wider text-primary">
              {counter}
            </span>
            <div className="flex flex-col gap-3 md:gap-4">
              <h3 className="font-[family-name:var(--font-heading)] text-2xl font-bold tracking-tight md:text-4xl leading-tight">
                {item.title}
              </h3>
              {item.description && (
                <p className="max-w-[26em] font-[family-name:var(--font-body)] text-sm md:text-base leading-relaxed opacity-80">
                  {item.description}
                </p>
              )}
            </div>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[var(--radius-image,1rem)] bg-black/5 md:h-full">
            <img
              src={item.imageSrc}
              alt={item.imageAlt ?? item.title}
              loading={index < 2 ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      ) : (
        <div className="relative h-full">
          <img src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/80" />
          <div className="relative flex items-start justify-between gap-4 p-6 text-white md:p-10">
            <h3 className="font-[family-name:var(--font-heading)] max-w-xl text-2xl font-bold md:text-4xl leading-tight">{item.title}</h3>
            <p className="shrink-0 rounded-full bg-black/40 px-3 py-1 font-mono text-xs backdrop-blur-sm border border-white/20">{counter}</p>
          </div>
        </div>
      )}
    </motion.div>
  );
};

const StackingCards3D = ({ items, label, title, primaryButton, secondaryButton, layout = "split", ariaLabel, className }: StackingCards3DProps) => {
  const stackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [native] = useState(() => typeof CSS !== "undefined" && CSS.supports("animation-timeline: view()"));
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start 0.1", "end 0.9"] });
  const scrubbed = !native && !reduce;
  const hasHeader = title || primaryButton || secondaryButton || label;

  return (
    <section aria-label={ariaLabel ?? title ?? "Highlights"} className={cn("stacking-cards-3d relative w-full px-4 py-[var(--section-space)] md:px-8", className)}>
      {hasHeader && (
        <div className={cn("mx-auto mb-8 flex w-full flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between md:gap-8 max-w-[var(--container)]")}>
          <div className="flex flex-col gap-2">
            {label && (
              <span className="w-fit rounded-full bg-sky-50 border border-sky-200 px-4 py-1 text-xs font-semibold text-sky-700 shadow-xs">
                {label}
              </span>
            )}
            {title && (
              <h2 className="font-[family-name:var(--font-heading)] max-w-2xl text-[length:var(--text-h1)] font-extrabold leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] text-foreground">
                {title}
              </h2>
            )}
          </div>
          {(primaryButton || secondaryButton) && (
            <div className="flex flex-wrap gap-3">
              {primaryButton && (
                <a href={primaryButton.href} className="btn-primary inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-md transition-all hover:opacity-90">
                  {primaryButton.text}
                </a>
              )}
              {secondaryButton && (
                <a href={secondaryButton.href} className="btn-secondary inline-flex h-11 items-center justify-center rounded-full bg-secondary px-6 text-sm font-medium text-secondary-foreground shadow-xs transition-all hover:bg-secondary/80">
                  {secondaryButton.text}
                </a>
              )}
            </div>
          )}
        </div>
      )}
      <div
        ref={stackRef}
        style={{ "--stack-row": "90svh", "--stack-top": "12svh", gridTemplateRows: `repeat(${Math.max(items.length - 1, 0)}, var(--stack-row)) calc(var(--stack-row) - 2 * var(--stack-top))` } as CSSProperties}
        className={cn("mx-auto grid w-full max-w-[var(--container)] [view-timeline-name:--stacking-cards-3d]")}
      >
        {items.map((item, index) => (
          <Card key={index} item={item} index={index} total={items.length} layout={layout} progress={scrollYProgress} scrubbed={scrubbed} />
        ))}
      </div>
    </section>
  );
};

export default StackingCards3D;
