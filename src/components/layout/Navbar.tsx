"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
        "w-[calc(100%-2rem)] max-w-5xl"
      )}
    >
      <nav
        className={cn(
          "flex items-center justify-between rounded-full border border-foreground/10 px-5 py-2.5 transition-all duration-300",
          scrolled
            ? "bg-background/70 backdrop-blur-xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.3)]"
            : "bg-foreground/[0.02] backdrop-blur-md"
        )}
      >
        <a href="#home" className="font-mono text-sm text-foreground tracking-tight">
          <span className="text-gradient font-semibold">cedric</span>
          <span className="text-muted/70">.dev</span>
        </a>
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="px-3 py-1.5 text-sm text-muted hover:text-foreground transition-colors rounded-full hover:bg-foreground/5"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="mailto:cedric.legarda97@gmail.com"
            className="hidden sm:inline-flex text-xs font-mono text-foreground/80 hover:text-foreground transition-colors border border-foreground/10 rounded-full px-3 py-1.5 bg-foreground/[0.02] hover:bg-foreground/[0.06]"
          >
            Get in touch
          </a>
        </div>
      </nav>
    </header>
  );
}
