"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import {
  BEAT,
  DURATION,
  EASE_EDITORIAL,
  VIEWPORT_ONCE,
  revealTransform,
} from "@/lib/motion";

type FadeInProps = {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  scale?: number;
  duration?: number;
  viewport?: {
    once?: boolean;
    amount?: "some" | "all" | number;
    margin?: string;
  };
  className?: string;
};

export function FadeIn({
  children,
  delay = 0,
  direction = "up",
  distance = 22,
  scale = 1,
  duration = DURATION.reveal,
  viewport = VIEWPORT_ONCE,
  className = "",
}: FadeInProps) {
  const shouldReduceMotion = useReducedMotion();

  const getOffset = () => {
    if (shouldReduceMotion) return { x: 0, y: 0 };
    switch (direction) {
      case "up":
        return { x: 0, y: distance };
      case "down":
        return { x: 0, y: -distance };
      case "left":
        return { x: distance, y: 0 };
      case "right":
        return { x: -distance, y: 0 };
      case "none":
      default:
        return { x: 0, y: 0 };
    }
  };

  const offset = getOffset();

  return (
    <motion.div
      initial={{
        opacity: 0,
        transform: revealTransform(
          offset.x,
          offset.y,
          shouldReduceMotion ? 1 : scale,
        ),
      }}
      whileInView={{
        opacity: 1,
        transform: revealTransform(0, 0, 1),
      }}
      viewport={viewport}
      transition={{
        duration: shouldReduceMotion ? BEAT.micro : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_EDITORIAL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
