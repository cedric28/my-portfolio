"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { techStack, categoryLabels, iconUrl, type TechCategory } from "@/lib/data/techStack";
import { SectionHeading } from "@/components/ui/section-heading";
import { SectionBackdrop } from "@/components/ui/section-backdrop";

const order: TechCategory[] = ["frontend", "backend", "database", "testing", "devops", "ai"];

export const TechStack = () => {
  const grouped = order.map((cat) => ({
    category: cat,
    label: categoryLabels[cat],
    items: techStack.filter((t) => t.category === cat),
  }));

  return (
    <section id="stack" className="relative py-24 md:py-32 overflow-hidden">
      <SectionBackdrop ghost="STACK" ghostAlign="left" glow="br" glowTone="b" />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10 z-[1]">
        <SectionHeading
          eyebrow="02 · Stack"
          title="What I build with."
          description="Front end, back end, the plumbing in between, and the AI tools I pair with daily."
        />

        <div className="mt-16 space-y-12">
          {grouped.map((group) => (
            <div key={group.category}>
              <div className="mb-5 flex items-center gap-3">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted/80">
                  {group.label}
                </h3>
                <div className="h-px flex-1 bg-gradient-to-r from-foreground/10 to-transparent" />
              </div>
              <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
                {group.items.map((item, i) => (
                  <motion.li
                    key={item.slug}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.4, delay: i * 0.03 }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    style={{
                      ["--tech-glow" as string]: `#${item.color}`,
                    }}
                    className="group relative flex flex-col items-center justify-center gap-2 rounded-xl border border-foreground/10 bg-foreground/[0.02] backdrop-blur px-3 py-5 hover:bg-foreground/[0.05] hover:border-foreground/20 hover:shadow-[0_8px_30px_-8px_var(--tech-glow)] transition-[background,border,box-shadow] duration-200 cursor-default"
                  >
                    <div className="relative h-8 w-8 flex items-center justify-center">
                      <Image
                        src={iconUrl(item.slug, item.color)}
                        alt={item.name}
                        width={32}
                        height={32}
                        className="object-contain transition-transform group-hover:scale-110"
                        unoptimized
                      />
                    </div>
                    <span className="text-xs text-muted group-hover:text-foreground transition-colors text-center leading-tight">
                      {item.name}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
