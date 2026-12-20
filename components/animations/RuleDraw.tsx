"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BEAT, EASE_IN_OUT, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

type RuleDrawProps = {
  orientation?: "horizontal" | "vertical";
  accent?: boolean;
  delay?: number;
  className?: string;
};

/** Architectural drafting-pen hairline that sweeps across from left→right or top→bottom. */
export function RuleDraw({
  orientation = "horizontal",
  accent = false,
  delay = 0.06,
  className,
}: RuleDrawProps) {
  const shouldReduceMotion = useReducedMotion();
  const isHorizontal = orientation === "horizontal";

  return (
    <motion.div
      aria-hidden="true"
      initial={
        shouldReduceMotion
          ? { opacity: 0 }
          : isHorizontal
            ? { scaleX: 0 }
            : { scaleY: 0 }
      }
      whileInView={
        shouldReduceMotion
          ? { opacity: 1 }
          : isHorizontal
            ? { scaleX: 1 }
            : { scaleY: 1 }
      }
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: shouldReduceMotion ? BEAT.micro : BEAT.editorial,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_IN_OUT,
      }}
      className={cn(
        isHorizontal ? "h-px w-full origin-left" : "w-0.5 origin-top self-stretch",
        accent ? "bg-accent" : "bg-border",
        className,
      )}
    />
  );
}
