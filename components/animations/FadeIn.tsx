"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  const isReplay = viewport.once === false;
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  const enterMargin = viewport.margin ?? "-60px 0px -60px 0px";

  useEffect(() => {
    if (!isReplay) return;
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    // Fade IN only after the element moves inside the inset viewport margin.
    const enterObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
        }
      },
      { rootMargin: enterMargin, threshold: 0 },
    );

    // Reset (hide) only after the element is completely outside the viewport.
    const exitObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) {
          setVisible(false);
        }
      },
      { rootMargin: "0px 0px 0px 0px", threshold: 0 },
    );

    enterObserver.observe(el);
    exitObserver.observe(el);

    return () => {
      enterObserver.disconnect();
      exitObserver.disconnect();
    };
  }, [isReplay, enterMargin]);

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
  const hidden = {
    opacity: 0,
    transform: revealTransform(
      offset.x,
      offset.y,
      shouldReduceMotion ? 1 : scale,
    ),
  };
  const shown = {
    opacity: 1,
    transform: revealTransform(0, 0, 1),
  };
  const revealTransition = {
    duration: shouldReduceMotion ? BEAT.micro : duration,
    delay: shouldReduceMotion ? 0 : delay,
    ease: EASE_EDITORIAL,
  };

  if (isReplay) {
    return (
      <motion.div
        ref={ref}
        initial={hidden}
        animate={visible ? shown : hidden}
        transition={visible ? revealTransition : { duration: 0 }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={hidden}
      whileInView={shown}
      viewport={viewport}
      transition={revealTransition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
