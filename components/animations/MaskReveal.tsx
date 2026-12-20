"use client";

import { useRef, type ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  BEAT,
  EASE_EDITORIAL,
  revealTransform,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type MaskRevealProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  trigger?: "inView" | "mount";
  hold?: boolean;
  skipInitial?: boolean;
  className?: string;
  innerClassName?: string;
};

/** Editorial masked baseline reveal: text rises crisply out of an overflow-hidden frame.
 *  Observes the OUTER unclipped wrapper via useInView so the translated child never clips itself out of IntersectionObserver. */
export function MaskReveal({
  children,
  delay = 0,
  duration = BEAT.signature,
  trigger = "inView",
  hold = false,
  skipInitial = false,
  className,
  innerClassName,
}: MaskRevealProps) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapperRef, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();

  const hidden = {
    opacity: shouldReduceMotion ? 0 : 1,
    transform: shouldReduceMotion
      ? revealTransform(0, 0)
      : "translate3d(0, 112%, 0)",
  };

  const visible = {
    opacity: 1,
    transform: revealTransform(0, 0),
    transition: {
      duration: shouldReduceMotion ? BEAT.micro : duration,
      delay: shouldReduceMotion ? 0 : delay,
      ease: EASE_EDITORIAL,
    },
  };

  const shouldShow =
    skipInitial || (trigger === "mount" ? !hold : inView);

  return (
    <span
      ref={wrapperRef}
      className={cn(
        "my-[-0.09em] block overflow-hidden py-[0.09em]",
        className,
      )}
    >
      <motion.span
        initial={skipInitial ? false : hidden}
        animate={shouldShow ? visible : hidden}
        className={cn("block will-change-transform", innerClassName)}
      >
        {children}
      </motion.span>
    </span>
  );
}
