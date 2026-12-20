import { Sparkles, Activity, Zap, Cpu, Award } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const metrics = [
  {
    icon: Zap,
    value: "< 15 ms",
    label: "Adaptive Latency",
    subtext: "Real-time AI Feedback",
    glow: "from-primary/20 via-sky-500/10 to-transparent",
    border: "group-hover:border-primary/50"
  },
  {
    icon: Cpu,
    value: "99.8%",
    label: "Neural Accuracy",
    subtext: "Precision Skill Mapping",
    glow: "from-accent/20 via-indigo-500/10 to-transparent",
    border: "group-hover:border-accent/50"
  },
  {
    icon: Activity,
    value: "14,000+",
    label: "Active Engineers",
    subtext: "Global Mentorship Mesh",
    glow: "from-sky-500/20 via-blue-500/10 to-transparent",
    border: "group-hover:border-sky-500/50"
  },
  {
    icon: Award,
    value: "100%",
    label: "Verifiable Badges",
    subtext: "Cryptographic Proofs",
    glow: "from-teal-500/20 via-primary/10 to-transparent",
    border: "group-hover:border-teal-500/50"
  }
];

const SPRING = { type: "spring", bounce: 0.2, duration: 1 } as const;

export default function HeroTelemetryBar() {
  const reduce = useReducedMotion();

  return (
    <section className="relative z-10 py-6 px-4 sm:px-6 lg:px-8 w-[var(--container)] mx-auto -mt-12 sm:-mt-16">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        transition={SPRING}
        className="relative rounded-[var(--radius-card)] border border-border bg-card/85 p-4 sm:p-6 backdrop-blur-xl shadow-2xl overflow-hidden text-card-foreground"
      >
        {/* Subtle Ambient Background Gradient Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary/10 via-accent/10 to-sky-500/10 blur-xl pointer-events-none -z-10" />

        {/* Header indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-border/60 text-[length:var(--text-small)] text-muted-foreground font-[family-name:var(--font-body)]">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-emerald-400 tracking-wide uppercase font-semibold text-[11px]">
              Platform Operational • v2.4 Adaptive Core
            </span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span>Autonomous Learning Mesh Active</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {metrics.map((item, idx) => {
            const IconComponent = item.icon;

            return (
              <motion.div
                key={idx}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ ...SPRING, delay: idx * 0.08 }}
                className={`group relative rounded-[var(--radius-card)] border border-border bg-background/40 p-4 transition-all duration-300 hover:bg-background/80 hover:-translate-y-1 ${item.border} cursor-pointer`}
              >
                {/* Glow backdrop on hover */}
                <div
                  className={`absolute inset-0 rounded-[var(--radius-card)] bg-gradient-to-br ${item.glow} opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none`}
                />

                <div className="relative z-10 flex flex-col justify-between h-full">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[length:var(--text-small)] font-medium text-muted-foreground group-hover:text-foreground transition-colors font-[family-name:var(--font-body)]">
                      {item.label}
                    </span>
                    <div className="p-2 rounded-[calc(var(--radius-button)*0.6)] bg-secondary/80 border border-border text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                      <IconComponent className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <div className="text-[length:var(--text-h2)] font-bold tracking-[var(--heading-tracking)] text-foreground font-[family-name:var(--font-heading)] group-hover:text-primary transition-colors">
                      {item.value}
                    </div>
                    <div className="text-[length:var(--text-small)] text-muted-foreground/80 group-hover:text-muted-foreground transition-colors mt-0.5 font-[family-name:var(--font-body)]">
                      {item.subtext}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
