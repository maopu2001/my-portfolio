"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  BEAT,
  DURATION,
  EASE_EDITORIAL,
  STAGGER,
  VIEWPORT_ONCE,
  revealTransform,
} from "@/lib/motion";

type StaggerContainerProps = {
  children: ReactNode;
  staggerDelay?: number;
  initialDelay?: number;
  /** While held, children stay in their initial hidden state behind the preloader. */
  hold?: boolean;
  /** Skip the initial entrance animation (renders visible at frame 0, e.g. when preloader was skipped). */
  skipInitial?: boolean;
  /** Use mount-driven animation for above-the-fold sections instead of whileInView. */
  trigger?: "inView" | "mount";
  className?: string;
};

export function StaggerContainer({
  children,
  staggerDelay = STAGGER.normal,
  initialDelay = 0,
  hold = false,
  skipInitial = false,
  trigger = "inView",
  className = "",
}: StaggerContainerProps) {
  const shouldReduceMotion = useReducedMotion();
  const effectiveStagger = shouldReduceMotion ? 0 : staggerDelay;

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: effectiveStagger,
        delayChildren: shouldReduceMotion ? 0 : initialDelay,
      },
    },
  };

  if (trigger === "mount") {
    return (
      <motion.div
        initial={skipInitial ? false : "hidden"}
        animate={hold ? "hidden" : "visible"}
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={skipInitial ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  offsetX = 0,
  offsetY = 18,
  scale = 1,
  duration = DURATION.reveal,
  className = "",
}: {
  children: ReactNode;
  offsetX?: number;
  offsetY?: number;
  scale?: number;
  duration?: number;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          transform: revealTransform(
            shouldReduceMotion ? 0 : offsetX,
            shouldReduceMotion ? 0 : offsetY,
            shouldReduceMotion ? 1 : scale,
          ),
        },
        visible: {
          opacity: 1,
          transform: revealTransform(0, 0, 1),
          transition: {
            duration: shouldReduceMotion ? BEAT.micro : duration,
            ease: EASE_EDITORIAL,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
