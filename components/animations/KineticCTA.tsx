"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { SPRING_TACTILE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type KineticCTAProps = {
  children: ReactNode;
  strength?: number;
  className?: string;
};

/** Subtle spring-damped magnetic pull (±4px default) for signature CTAs on pointer devices. */
export function KineticCTA({
  children,
  strength = 4,
  className,
}: KineticCTAProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_TACTILE);
  const springY = useSpring(y, SPRING_TACTILE);
  const transform = useMotionTemplate`translate3d(${springX}px, ${springY}px, 0)`;

  const handlePointerMove = (e: PointerEvent<HTMLSpanElement>) => {
    if (
      shouldReduceMotion ||
      e.pointerType !== "mouse" ||
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(Math.max(-1, Math.min(1, relX)) * strength);
    y.set(Math.max(-1, Math.min(1, relY)) * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={shouldReduceMotion ? undefined : { transform }}
      className={cn("inline-flex will-change-transform", className)}
    >
      {children}
    </motion.span>
  );
}

/** Dual-arrow micro-exchange paired with a parent `.kinetic-trigger` element. */
export function KineticArrow({
  glyph = "→",
  diagonal = false,
}: {
  glyph?: string;
  diagonal?: boolean;
}) {
  return (
    <span
      className="kinetic-arrow"
      data-diagonal={diagonal ? "true" : undefined}
      aria-hidden="true"
    >
      <span className="kinetic-arrow-lead">{glyph}</span>
      <span className="kinetic-arrow-trail">{glyph}</span>
    </span>
  );
}
