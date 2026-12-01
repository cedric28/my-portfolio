"use client";

import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionBackdrop } from "@/components/ui/section-backdrop";
import { MapPin, Briefcase, GraduationCap, Sparkles, Code2, Server, CreditCard, Cloud } from "lucide-react";

const facts = [
  { icon: Briefcase, label: "8+ years", sub: "professional experience" },
  { icon: MapPin, label: "Balanga, PH", sub: "based in Bataan" },
  { icon: GraduationCap, label: "BSIT", sub: "Cavite State University" },
  { icon: Sparkles, label: "FullStack", sub: "frontend + backend + cloud" },
];

const expertise = [
  "FullStack Development",
  "Web Development",
  "System Administration",
  "Project Management",
  "Payment Integration",
  "Microservices",
];

const services = [
  {
    icon: Code2,
    title: "Frontend Engineering",
    body: "React, Next.js, TypeScript. Design systems, Storybook, a11y-first components.",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    body: "Node, NestJS, Python. REST, GraphQL, and real-time via Pusher.",
  },
  {
    icon: CreditCard,
    title: "Payments & Integrations",
    body: "Dragonpay, GCash, PayMaya, USDT. I've wired up the ones you've heard of.",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    body: "AWS, Docker, Jenkins, GitHub Actions. From local dev to prod rollouts.",
  },
];

export const About = () => {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden">
      <SectionBackdrop ghost="ABOUT" ghostAlign="right" glow="tl" glowTone="a" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10 z-[1]">
        <div className="grid grid-cols-1 md:grid-cols-[380px_1fr] gap-12 md:gap-16 items-start">
          <div className="relative aspect-[4/5] w-full max-w-sm mx-auto md:mx-0 rounded-2xl overflow-hidden border-gradient">
            <Image
              src="/cedric.jpg"
              alt="Cedric Nathan Legarda"
              fill
              sizes="(max-width: 768px) 100vw, 380px"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </div>

          <div>
            <SectionHeading
              eyebrow="01 · About"
              title="Writing software for the web since 2018."
            />

            <div className="mt-8 space-y-4 text-muted leading-relaxed max-w-2xl">
              <p>
                I&apos;m a FullStack Developer based in Bataan, Philippines. I
                build the UI, write the API, wire up the database, and handle
                the deployments in between.
              </p>
              <p>
                I&apos;ve worked on casino platforms, an IATA-compliant aviation
                system at Collins Aerospace, payment rails at Dragonpay, data
                pipelines at DHL Malaysia, property portals in three countries,
                and horse-racing software in Australia. Different problems, same
                job: make it fast, keep it working, ship it on time.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-2">
              {expertise.map((e) => (
                <span
                  key={e}
                  className="rounded-full border border-foreground/10 bg-foreground/[0.03] px-3 py-1.5 text-xs font-medium text-foreground/80 backdrop-blur"
                >
                  {e}
                </span>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-4 backdrop-blur hover:bg-foreground/[0.04] transition-colors"
                >
                  <f.icon className="h-4 w-4 text-violet-400 mb-3" />
                  <div className="text-sm font-semibold text-foreground">
                    {f.label}
                  </div>
                  <div className="text-xs text-muted/70 mt-0.5">{f.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24">
          <div className="mb-6 flex items-baseline gap-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
              What I do
            </h3>
            <div className="h-px flex-1 bg-gradient-to-r from-foreground/10 to-transparent" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((s) => (
              <div
                key={s.title}
                className="group relative rounded-2xl border border-foreground/10 bg-foreground/[0.02] backdrop-blur p-6 hover:border-foreground/20 hover:bg-foreground/[0.04] transition-colors"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-cyan-400/10 border border-foreground/10 mb-4">
                  <s.icon className="h-5 w-5 text-violet-300" />
                </div>
                <h4 className="text-sm font-semibold text-foreground mb-2">
                  {s.title}
                </h4>
                <p className="text-sm text-muted leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
