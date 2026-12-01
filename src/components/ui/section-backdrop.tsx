import { cn } from "@/lib/utils";

type Props = {
  ghost?: string;
  /** Position of the ghost word — 'left' | 'right' | 'center' */
  ghostAlign?: "left" | "right" | "center";
  /** Position of the glow blob — 'tl' | 'tr' | 'bl' | 'br' | 'center' */
  glow?: "tl" | "tr" | "bl" | "br" | "center";
  /** Glow accent — primary (violet→cyan) or secondary (cyan→violet) */
  glowTone?: "a" | "b";
};

const glowClass: Record<NonNullable<Props["glow"]>, string> = {
  tl: "top-[-10%] left-[-10%]",
  tr: "top-[-10%] right-[-10%]",
  bl: "bottom-[-10%] left-[-10%]",
  br: "bottom-[-10%] right-[-10%]",
  center: "top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
};

const ghostAlignClass: Record<NonNullable<Props["ghostAlign"]>, string> = {
  left: "left-[-4%] text-left",
  right: "right-[-4%] text-right",
  center: "left-1/2 -translate-x-1/2 text-center",
};

export const SectionBackdrop = ({
  ghost,
  ghostAlign = "right",
  glow = "tr",
  glowTone = "a",
}: Props) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden z-0">
    <div
      className={cn(
        "absolute h-[520px] w-[520px] rounded-full blur-[120px] opacity-30",
        glowClass[glow],
        glowTone === "a"
          ? "bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.55),transparent_60%)]"
          : "bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.45),transparent_60%)]",
      )}
    />
    {ghost && (
      <div
        className={cn(
          "absolute top-1/2 -translate-y-1/2 whitespace-nowrap select-none",
          "font-semibold uppercase tracking-tighter leading-none",
          "text-[clamp(8rem,22vw,22rem)]",
          "text-foreground/[0.03]",
          ghostAlignClass[ghostAlign],
        )}
      >
        {ghost}
      </div>
    )}
  </div>
);
