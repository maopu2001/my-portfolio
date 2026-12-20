"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { usePreloaderState } from "@/components/Preloader";
import { BEAT, EASE_EDITORIAL, revealTransform } from "@/lib/motion";

/** Crisp editorial sheet arrival on route changes.
 *  Skips hidden state when the session preloader is active so it never clashes with Hero.
 *  Clears transform on completion so fixed-position descendants (e.g. ReadingProgressBar) stay viewport-locked. */
export default function Template({ children }: { children: ReactNode }) {
  const preloaderState = usePreloaderState();
  const shouldReduceMotion = useReducedMotion();
  const skip = preloaderState !== "static";

  return (
    <motion.div
      initial={
        skip
          ? false
          : {
              opacity: 0,
              transform: revealTransform(0, shouldReduceMotion ? 0 : 12),
            }
      }
      animate={{
        opacity: 1,
        transform: revealTransform(0, 0),
        transitionEnd: { transform: "none" },
      }}
      transition={{
        duration: shouldReduceMotion ? BEAT.micro : 0.38,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}
