"use client";

import { motion, type Variants } from "framer-motion";
import { createElement, useMemo } from "react";
import { useReducedMotion } from "@/lib/hooks";
import type { ElementType } from "react";

type RevealProps = {
  text: string;
  as?: ElementType;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  once?: boolean;
};

const containerVariants = (stagger: number, delay: number): Variants => ({
  hidden: {},
  show: {
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

const wordVariants = (duration: number): Variants => ({
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration, ease: [0.22, 1, 0.36, 1] },
  },
});

export const Reveal = ({
  text,
  as = "span",
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  duration = 0.7,
  once = true,
}: RevealProps) => {
  const reduced = useReducedMotion();
  const MotionTag = useMemo(() => motion.create(as), [as]);
  const words = text.split(" ");

  if (reduced) {
    return createElement(as, { className }, text);
  }

  return (
    <MotionTag
      className={className}
      variants={containerVariants(stagger, delay)}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-baseline"
          style={{ paddingBottom: "0.12em", marginBottom: "-0.12em" }}
        >
          <motion.span
            variants={wordVariants(duration)}
            className={`inline-block will-change-transform ${wordClassName ?? ""}`}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
