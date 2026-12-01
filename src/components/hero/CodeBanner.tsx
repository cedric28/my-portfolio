"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useIsCoarsePointer, useReducedMotion } from "@/lib/hooks";

type CodeLineProps = {
  n: number;
  children: React.ReactNode;
};

const CodeLine = ({ n, children }: CodeLineProps) => (
  <div className="flex gap-6">
    <span className="w-6 shrink-0 text-right font-mono text-[11px] text-muted/40 tabular-nums">
      {String(n).padStart(2, "0")}
    </span>
    <span className="font-mono text-[13px] leading-relaxed">{children}</span>
  </div>
);

const S = {
  comment: "text-emerald-400/70",
  keyword: "text-violet-400",
  type: "text-cyan-300",
  fn: "text-yellow-200",
  str: "text-orange-300",
  prop: "text-sky-300",
  punct: "text-muted/70",
  val: "text-foreground/80",
};

export const CodeBanner = () => {
  const ref = useRef<HTMLDivElement>(null);
  const coarse = useIsCoarsePointer();
  const reduced = useReducedMotion();
  const disabled = coarse || reduced;

  const [hovering, setHovering] = useState(false);

  // 0.5, 0.5 = cursor at center
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  // Spring for smooth lag
  const sx = useSpring(mx, { stiffness: 140, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 140, damping: 20, mass: 0.6 });

  // Tilt ranges
  const rotateY = useTransform(sx, [0, 1], [18, -18]);
  const rotateX = useTransform(sy, [0, 1], [-14, 14]);

  // Idle oscillation when not hovering
  useEffect(() => {
    if (disabled || hovering) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      mx.set(0.5 + Math.sin(t * 0.4) * 0.18);
      my.set(0.5 + Math.sin(t * 0.3 + 1.2) * 0.14);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [disabled, hovering, mx, my]);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    if (!hovering) setHovering(true);
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const onLeave = () => setHovering(false);

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative w-full [perspective:1400px]"
      style={{ transformStyle: "preserve-3d" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        style={disabled ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative w-full will-change-transform"
      >
        {/* Editor window (base plane, z = 0) */}
        <div
          className="relative rounded-2xl overflow-hidden border border-foreground/10 bg-[#0d0d0f] shadow-[0_40px_100px_-30px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.03)_inset]"
          style={{ transform: "translateZ(0px)" }}
        >
          {/* Title bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-foreground/[0.03] border-b border-foreground/5">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-muted/80">
              <span className="text-muted/50">›_</span>
              <span>portfolio.ts</span>
            </div>
            <span className="font-mono text-[10px] text-muted/50 uppercase tracking-[0.2em]">
              cedric · dev
            </span>
          </div>

          {/* Code */}
          <div className="p-5 md:p-6 space-y-1.5">
            <CodeLine n={1}>
              <span className={S.comment}>// From idea to production.</span>
            </CodeLine>
            <CodeLine n={2}>
              <span className={S.keyword}>const</span>{" "}
              <span className={S.type}>portfolio</span>{" "}
              <span className={S.punct}>=</span>{" "}
              <span className={S.keyword}>await</span>{" "}
              <span className={S.fn}>cedric</span>
              <span className={S.punct}>.</span>
              <span className={S.fn}>build</span>
              <span className={S.punct}>({`{`}</span>
            </CodeLine>
            <CodeLine n={3}>
              <span className="pl-4 inline-flex gap-2">
                <span className={S.prop}>idea</span>
                <span className={S.punct}>:</span>
                <span className={S.str}>&apos;something that matters&apos;</span>
                <span className={S.punct}>,</span>
              </span>
            </CodeLine>
            <CodeLine n={4}>
              <span className="pl-4 inline-flex gap-2 flex-wrap">
                <span className={S.prop}>stack</span>
                <span className={S.punct}>:</span>
                <span className={S.punct}>[</span>
                <span className={S.str}>&apos;Next.js&apos;</span>
                <span className={S.punct}>,</span>
                <span className={S.str}>&apos;React&apos;</span>
                <span className={S.punct}>,</span>
                <span className={S.str}>&apos;Node&apos;</span>
                <span className={S.punct}>],</span>
              </span>
            </CodeLine>
            <CodeLine n={5}>
              <span className="pl-4 inline-flex gap-2">
                <span className={S.prop}>years</span>
                <span className={S.punct}>:</span>
                <span className={S.val}>8</span>
                <span className={S.punct}>,</span>
              </span>
            </CodeLine>
            <CodeLine n={6}>
              <span className="pl-4 inline-flex gap-2">
                <span className={S.prop}>shipping</span>
                <span className={S.punct}>:</span>
                <span className={S.keyword}>true</span>
                <span className={S.punct}>,</span>
              </span>
            </CodeLine>
            <CodeLine n={7}>
              <span className="pl-4 inline-flex gap-2">
                <span className={S.prop}>possibilities</span>
                <span className={S.punct}>:</span>
                <span className={S.type}>Infinity</span>
                <span className={S.punct}>,</span>
              </span>
            </CodeLine>
            <CodeLine n={8}>
              <span className={S.punct}>{`});`}</span>
              <span className="ml-2 inline-block h-[14px] w-[2px] bg-foreground align-middle animate-pulse" />
            </CodeLine>
          </div>

          {/* Footer strip */}
          <div className="flex items-center justify-between px-5 py-2 border-t border-foreground/5 bg-foreground/[0.02]">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/60">
              main*
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted/60">
              TypeScript · 8 lines
            </span>
          </div>
        </div>

        {/* Floating callout card (floats forward, z = 60px) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.7 }}
          style={{ transform: "translateZ(60px)" }}
          className="absolute -bottom-6 -left-6 right-10 md:-left-10 md:right-20 rounded-xl bg-background/95 backdrop-blur border border-foreground/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] overflow-hidden"
        >
          <div className="flex items-center gap-4 py-4 pl-5 pr-4 border-l-2 border-violet-500">
            <div className="h-10 w-10 shrink-0 rounded-lg bg-gradient-to-br from-violet-500/20 to-cyan-400/10 border border-foreground/10 flex items-center justify-center">
              <span className="font-mono text-base text-violet-300">{`{}`}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-foreground truncate">
                Shipping, not showcasing.
              </div>
              <div className="text-xs text-muted/80 truncate">
                Code that runs on Monday morning.
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted/70" />
          </div>
        </motion.div>

        {/* Status chip (floats highest, z = 90px) */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{ transform: "translateZ(90px)" }}
          className="absolute -top-4 left-4 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/95 backdrop-blur px-3 py-1.5 text-xs font-mono shadow-[0_15px_30px_-10px_rgba(0,0,0,0.5)]"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-violet-400 animate-pulse" />
          <span className="text-foreground/80">Ready for your next build</span>
        </motion.div>

        {/* Soft glow behind the editor, sinks back */}
        <div
          aria-hidden
          style={{ transform: "translateZ(-40px)" }}
          className="pointer-events-none absolute inset-4 rounded-2xl bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-400/15 blur-2xl -z-10"
        />
      </motion.div>
    </div>
  );
};
