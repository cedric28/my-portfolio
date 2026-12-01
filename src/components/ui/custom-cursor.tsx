"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useIsCoarsePointer, useReducedMotion } from "@/lib/hooks";

const HOVER_SELECTOR = 'a, button, [role="button"], [data-cursor="hover"]';

export const CustomCursor = () => {
  const [mounted, setMounted] = useState(false);
  const [hovering, setHovering] = useState(false);

  const coarse = useIsCoarsePointer();
  const reduced = useReducedMotion();
  const disabled = coarse || reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 450, damping: 32, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 450, damping: 32, mass: 0.35 });

  const rafRef = useRef<number | null>(null);
  const lastPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (disabled) return;

    const onMove = (e: MouseEvent) => {
      lastPos.current = { x: e.clientX, y: e.clientY };
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        x.set(lastPos.current.x);
        y.set(lastPos.current.y);
        rafRef.current = null;
      });
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      setHovering(!!t?.closest(HOVER_SELECTOR));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [disabled, x, y]);

  if (!mounted || disabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[100] rounded-full mix-blend-difference"
      style={{
        x: sx,
        y: sy,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: hovering ? 40 : 12,
        height: hovering ? 40 : 12,
        backgroundColor: "#ffffff",
      }}
      transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.5 }}
    />
  );
}
