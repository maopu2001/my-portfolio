"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { BEAT, EASE_EDITORIAL } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ApertureRevealProps = {
  children: ReactNode;
  from?: "bottom" | "left" | "right";
  trigger?: "inView" | "mount";
  hold?: boolean;
  skipInitial?: boolean;
  delay?: number;
  duration?: number;
  /** Optional subtle vertical scroll parallax offset in px (e.g. 24). */
  parallaxOffset?: number;
  className?: string;
};

const CLIP_FROM = {
  bottom: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
} as const;

/** Photographic shutter wipe using clip-path + internal counter-scale settle.
 *  Observes the OUTER unclipped wrapper via useInView so clip-path never prevents intersection. */
export function ApertureReveal({
  children,
  from = "bottom",
  trigger = "inView",
  hold = false,
  skipInitial = false,
  delay = 0,
  duration = BEAT.signature,
  parallaxOffset = 0,
  className,
}: ApertureRevealProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();
  const useParallax = parallaxOffset !== 0 && !shouldReduceMotion;

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });
  const parallaxTransform = useTransform(
    scrollYProgress,
    [0, 1],
    [
      `translate3d(0, ${-parallaxOffset}px, 0)`,
      `translate3d(0, ${parallaxOffset}px, 0)`,
    ],
  );

  const outerHidden = shouldReduceMotion
    ? { opacity: 0, clipPath: "inset(0% 0% 0% 0%)" }
    : { opacity: 1, clipPath: CLIP_FROM[from] };

  const outerVisible = {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0%)",
    transition: {
      duration: shouldReduceMotion ? BEAT.micro : duration,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  };

  const innerHidden = shouldReduceMotion
    ? { transform: "scale(1)" }
    : { transform: "scale(1.1)" };

  const innerVisible = {
    transform: "scale(1)",
    transition: {
      duration: shouldReduceMotion ? BEAT.micro : duration * 1.12,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  };

  const shouldShow = skipInitial || (trigger === "mount" ? !hold : inView);

  return (
    <div ref={wrapperRef} className={cn("overflow-hidden", className)}>
      <motion.div
        style={useParallax ? { transform: parallaxTransform } : undefined}
        className="size-full"
      >
        <motion.div
          initial={skipInitial ? false : outerHidden}
          animate={shouldShow ? outerVisible : outerHidden}
          className="size-full will-change-[clip-path,opacity]"
        >
          <motion.div
            initial={skipInitial ? false : innerHidden}
            animate={shouldShow ? innerVisible : innerHidden}
            className="size-full will-change-transform"
          >
            {children}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
