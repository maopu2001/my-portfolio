"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { BEAT, EASE_EDITORIAL } from "@/lib/motion";

/** Fixed hairline reading-progress bar at the top edge of case studies. */
export function ReadingProgressBar() {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  if (shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: smoothScaleX }}
      className="fixed inset-x-0 top-0 z-60 h-[2px] origin-left bg-accent"
    />
  );
}

type TocItem = {
  id: string;
  label: string;
};

/** Scroll-spy table of contents with a smooth active indicator dot. */
export function ProjectToc({ items }: { items: TocItem[] }) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0 || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="flex flex-col space-y-1 font-mono text-xs">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? "location" : undefined}
            className={`relative flex items-center gap-2 rounded-lg px-2.5 py-1.5 transition-colors duration-(--duration-hover) ease-out ${
              isActive
                ? "bg-accent/10 font-semibold text-accent-strong"
                : "text-muted-foreground hover:bg-muted hover:text-accent-strong"
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId="toc-active-indicator"
                transition={{ duration: BEAT.surface, ease: EASE_EDITORIAL }}
                className="size-1.5 shrink-0 rounded-full bg-accent-strong"
              />
            ) : (
              <span className="size-1.5 shrink-0 rounded-full bg-border" />
            )}
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
