"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { CodeBanner } from "./CodeBanner";
import { projects } from "@/lib/data/projects";
import { experience } from "@/lib/data/experience";
import { ArrowRight, Download, Mail, Phone } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.21-1.49 3.18-1.18 3.18-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
  </svg>
);

const heroSocials = [
  { label: "GitHub", href: "https://github.com/cedric28", icon: GithubIcon, external: true },
  { label: "Email", href: "mailto:cedric.legarda97@gmail.com", icon: Mail, external: false },
  { label: "Phone", href: "tel:+639176270449", icon: Phone, external: false },
];

const uniqueCompanies = new Set(experience.map((e) => e.company)).size;
const heroStats = [
  { value: "8+", label: "Years" },
  { value: `${projects.length}`, label: "Projects shipped" },
  { value: `${uniqueCompanies}`, label: "Companies" },
];

export const Hero = () => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hero-fade", { opacity: 0, y: 20 });
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(".hero-eyebrow", { opacity: 1, y: 0, duration: 0.6 }, 0.1)
        .to(
          ".hero-fade",
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
          0.9,
        );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="home"
      className="relative min-h-[100dvh] w-full overflow-hidden flex items-center"
    >
      {/* Grid background */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 opacity-[0.25]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(127,127,127,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(127,127,127,0.12) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 60% at 50% 50%, black 40%, transparent 85%)",
        }}
      />

      {/* Ambient gradient wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 50% 40% at 15% 30%, rgba(139,92,246,0.18), transparent 60%), radial-gradient(ellipse 40% 50% at 85% 70%, rgba(34,211,238,0.12), transparent 60%)",
        }}
      />

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-transparent via-transparent to-background" />

      {/* Left vertical label */}
      <div className="hero-fade pointer-events-none hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 z-10 opacity-0">
        <span className="block font-mono text-[10px] uppercase tracking-[0.4em] text-muted/60 whitespace-nowrap origin-left rotate-180 [writing-mode:vertical-rl]">
          cedric.dev · portfolio 2026
        </span>
      </div>

      {/* Right vertical social column */}
      <div className="hero-fade hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 z-10 flex-col items-center gap-5 opacity-0">
        {heroSocials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.external ? "_blank" : undefined}
            rel={s.external ? "noreferrer noopener" : undefined}
            aria-label={s.label}
            className="text-muted/70 hover:text-foreground transition-colors"
          >
            <s.icon className="h-4 w-4" />
          </a>
        ))}
        <div className="h-16 w-px bg-gradient-to-b from-muted/30 to-transparent mt-2" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-14 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-16 lg:gap-12 items-center">
          {/* Left column: text */}
          <div>
            <div className="hero-eyebrow inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.03] px-3 py-1 text-xs font-mono uppercase tracking-[0.18em] text-foreground/80 backdrop-blur mb-8 opacity-0">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for opportunities
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-7xl xl:text-8xl font-semibold tracking-tight leading-[0.95]">
              <Reveal as="span" text="Cedric Nathan" className="block text-foreground" delay={0.2} />
              <Reveal as="span" text="Legarda." className="block text-foreground" delay={0.35} />
              <Reveal
                as="span"
                text="FullStack Developer."
                className="block text-gradient"
                wordClassName="text-gradient"
                delay={0.5}
              />
            </h1>

            <p className="hero-fade mt-8 max-w-xl text-lg md:text-xl text-muted leading-relaxed opacity-0">
              I build web platforms, front to back. For 8 years I&apos;ve
              shipped software for casinos, aviation, fintech, logistics, and
              real estate — the kind that has to actually work on Monday
              morning.
            </p>

            <div className="hero-fade mt-10 flex flex-wrap gap-4 opacity-0">
              <Magnetic>
                <a href="#projects">
                  <Button size="lg" variant="primary">
                    View projects <ArrowRight className="h-4 w-4" />
                  </Button>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="/CV-Cedric-Nathan-Legarda.pdf" download>
                  <Button size="lg" variant="secondary">
                    <Download className="h-4 w-4" /> Download CV
                  </Button>
                </a>
              </Magnetic>
            </div>

            <div className="hero-fade mt-12 flex flex-wrap items-center gap-x-10 gap-y-6 opacity-0">
              {heroStats.map((s, i) => (
                <div key={s.label} className="flex items-center gap-10">
                  <div>
                    <div className="text-3xl md:text-4xl font-semibold text-foreground tracking-tight tabular-nums">
                      {s.value}
                    </div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted/70">
                      {s.label}
                    </div>
                  </div>
                  {i < heroStats.length - 1 && (
                    <div className="hidden sm:block h-10 w-px bg-foreground/10" aria-hidden />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right column: code banner */}
          <div className="hero-fade relative opacity-0 lg:pl-8">
            <CodeBanner />
          </div>
        </div>

        <div className="hero-fade absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted/70">
            Scroll
          </span>
          <div className="h-8 w-px bg-gradient-to-b from-muted/60 to-transparent" />
        </div>
      </div>
    </section>
  );
}
