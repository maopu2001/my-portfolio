"use client";

import { useRef, useState, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  BEAT,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  revealTransform,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type TimelineSpineProps = {
  children: ReactNode;
  className?: string;
};

/** Scroll-linked vertical spine that draws downward as the reader scrolls through milestones. */
export function TimelineSpine({ children, className }: TimelineSpineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 62%"],
  });

  const smoothScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {/* Static muted rail */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-px bg-border"
      />
      {/* Scroll-drawn accent spine */}
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? { scaleY: 1 }
            : { scaleY: smoothScaleY }
        }
        className="absolute inset-y-0 left-0 w-[1.5px] origin-top bg-accent"
      />
      {children}
    </div>
  );
}

type TimelineEntryProps = {
  children: ReactNode;
  dotClassName?: string;
  className?: string;
};

/** Individual milestone entry: dot activates with one-shot ring while text slides from the side. */
export function TimelineEntry({
  children,
  dotClassName = "-left-[31px] size-3.5",
  className,
}: TimelineEntryProps) {
  const entryRef = useRef<HTMLDivElement>(null);
  const inView = useInView(entryRef, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();
  const [activated, setActivated] = useState(false);

  const isActive = inView || activated;

  return (
    <div
      ref={entryRef}
      className={cn("group relative", className)}
    >
      <motion.div
        data-active={isActive && !shouldReduceMotion ? "true" : "false"}
        initial={
          shouldReduceMotion
            ? false
            : { scale: 0.85, opacity: 0.4 }
        }
        whileInView={{ scale: 1, opacity: 1 }}
        onViewportEnter={() => setActivated(true)}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: shouldReduceMotion ? BEAT.micro : BEAT.editorial,
          ease: EASE_EDITORIAL,
        }}
        className={cn(
          "timeline-dot-ring absolute top-1.5 rounded-full border-2 border-accent transition-[scale,background-color] duration-(--duration-hover) ease-out group-hover:scale-125",
          isActive ? "bg-accent" : "bg-background",
          dotClassName,
        )}
      />
      <motion.div
        initial={{
          opacity: 0,
          transform: revealTransform(shouldReduceMotion ? 0 : 22, 0),
        }}
        whileInView={{
          opacity: 1,
          transform: revealTransform(0, 0),
        }}
        viewport={VIEWPORT_ONCE}
        transition={{
          duration: shouldReduceMotion ? BEAT.micro : BEAT.editorial,
          ease: EASE_EDITORIAL,
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
