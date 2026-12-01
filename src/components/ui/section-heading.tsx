import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export const SectionHeading = ({ eyebrow, title, description, align = "left", className }: Props) => {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
          {eyebrow}
        </span>
      )}
      <Reveal
        as="h2"
        text={title}
        className="text-3xl md:text-5xl font-semibold tracking-tight text-foreground"
      />
      {description && (
        <p className="max-w-2xl text-muted leading-relaxed">{description}</p>
      )}
    </div>
  );
}
