"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import type { Project } from "@/lib/data/projects";
import { techBySlug, iconUrl } from "@/lib/data/techStack";
import { screenshotUrl } from "@/lib/microlink";
import { useIsCoarsePointer, useReducedMotion } from "@/lib/hooks";

export const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const shot = screenshotUrl(project.url);
  const ref = useRef<HTMLAnchorElement>(null);

  const coarse = useIsCoarsePointer();
  const reduced = useReducedMotion();
  const tiltOff = coarse || reduced;

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [8, -8]), { stiffness: 220, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-10, 10]), { stiffness: 220, damping: 20 });
  const shineX = useTransform(mx, (v) => `${v * 100}%`);
  const shineY = useTransform(my, (v) => `${v * 100}%`);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (tiltOff || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width);
    my.set((e.clientY - rect.top) / rect.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  const motionStyle = tiltOff
    ? ({ ["--shx" as string]: shineX, ["--shy" as string]: shineY } as React.CSSProperties)
    : ({
        rotateX: rx,
        rotateY: ry,
        transformPerspective: 900,
        ["--shx" as string]: shineX,
        ["--shy" as string]: shineY,
      } as React.CSSProperties);

  return (
    <motion.a
      ref={ref}
      href={project.url}
      target="_blank"
      rel="noreferrer noopener"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.05 }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={motionStyle}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-foreground/10 bg-foreground/[0.02] backdrop-blur hover:border-foreground/20 transition-colors duration-300 [transform-style:preserve-3d] will-change-transform"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-card">
        <Image
          src={shot}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
        <div className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-foreground/10 backdrop-blur-md border border-foreground/20 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 group-hover:translate-y-0">
          <ArrowUpRight className="h-4 w-4 text-foreground" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <h3 className="text-base font-semibold text-foreground leading-tight">
              {project.title}
            </h3>
            <p className="text-xs font-mono text-muted/70 mt-0.5 uppercase tracking-wider">
              {project.company}
            </p>
          </div>
        </div>

        <p className="text-sm text-muted leading-relaxed mb-4 flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((slug) => {
            const t = techBySlug[slug];
            if (!t) return null;
            return (
              <span
                key={slug}
                title={t.name}
                className="inline-flex items-center gap-1 rounded-md border border-foreground/10 bg-foreground/[0.03] px-1.5 py-0.5"
              >
                <Image
                  src={iconUrl(t.slug, t.color)}
                  alt={t.name}
                  width={12}
                  height={12}
                  className="h-3 w-3 object-contain"
                  unoptimized
                />
                <span className="text-[10px] text-muted">{t.name}</span>
              </span>
            );
          })}
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-soft-light [background:radial-gradient(400px_circle_at_var(--shx)_var(--shy),rgba(127,127,127,0.25),transparent_40%)]"
      />
    </motion.a>
  );
}
