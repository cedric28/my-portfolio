"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

type MarqueeProps = {
  children: ReactNode;
  /** Duration in seconds for a full loop */
  duration?: number;
  reverse?: boolean;
  className?: string;
  gap?: string;
  pauseOnHover?: boolean;
};

export const Marquee = ({
  children,
  duration = 40,
  reverse = false,
  className,
  gap = "4rem",
  pauseOnHover = true,
}: MarqueeProps) => (
  <div
    className={cn(
      "group relative flex w-full overflow-hidden",
      "[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]",
      className,
    )}
    style={
      {
        ["--duration" as string]: `${duration}s`,
        ["--gap" as string]: gap,
      } as React.CSSProperties
    }
  >
    {[0, 1].map((i) => (
      <div
        key={i}
        aria-hidden={i === 1}
        className={cn(
          "flex shrink-0 items-center justify-around min-w-full",
          "animate-marquee motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
          pauseOnHover && "group-hover:[animation-play-state:paused]",
        )}
        style={{ gap }}
      >
        {children}
      </div>
    ))}
  </div>
);
