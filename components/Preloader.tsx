"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/lib/content";
import { DURATION, EASE_EDITORIAL, EASE_IN_OUT, EASE_OUT } from "@/lib/motion";

/* Session preloader: brand overlay -> blurred letter stagger -> line sweep ->
   subtitle -> letters exit -> overlay slides up. Shown once per session,
   skipped on reloads and for prefers-reduced-motion users. Cadence preserved
   at ~4.3s with unified EASE_OUT / EASE_IN_OUT curves and GPU transforms. */

const BRAND = (profile.shortName || profile.name).split("");
const SUBTITLE = "COMPUTER SCIENCE · TEACHING · RESEARCH";

type Phase = "pending" | "playing" | "leaving" | "done";
export type PreloaderState = "static" | "hold" | "reveal";

declare global {
  interface Window {
    __preloaderPlaying?: boolean;
    __preloaderRevealed?: boolean;
    __preloaderDone?: boolean;
  }
}

function notifyPreloaderReveal() {
  window.__preloaderRevealed = true;
  window.dispatchEvent(new Event("preloader:reveal"));
}

function notifyPreloaderDone() {
  window.__preloaderDone = true;
  window.dispatchEvent(new Event("preloader:done"));
}

function subscribePreloader(callback: () => void) {
  window.addEventListener("preloader:reveal", callback);
  window.addEventListener("preloader:done", callback);
  return () => {
    window.removeEventListener("preloader:reveal", callback);
    window.removeEventListener("preloader:done", callback);
  };
}

function getPreloaderSnapshot(): PreloaderState {
  if (typeof window === "undefined") return "static";
  if (window.__preloaderDone) return "static";
  if (window.__preloaderRevealed) return "reveal";
  if (
    window.__preloaderPlaying ||
    document.documentElement.classList.contains("preloader-boot")
  ) {
    return "hold";
  }
  return "static";
}

function getPreloaderServerSnapshot(): PreloaderState {
  return "static";
}

export function Preloader() {
  const [phase, setPhase] = useState<Phase>("pending");
  const timers = useRef<number[]>([]);
  const shouldReduceMotion = useReducedMotion();

  /* The static SSR cover is only needed until the real overlay exists —
     drop the boot class pre-paint so it never shows through the slide-up. */
  useLayoutEffect(() => {
    if (phase === "playing" || phase === "done") {
      document.documentElement.classList.remove("preloader-boot");
    }
  }, [phase]);

  useEffect(() => {
    const nav = performance.getEntriesByType("navigation")[0] as
      PerformanceNavigationTiming | undefined;
    const isReload = nav?.type === "reload";
    const seen = sessionStorage.getItem("preloaderSeen");

    if (seen || isReload || shouldReduceMotion) {
      notifyPreloaderDone();
      return;
    }

    window.__preloaderPlaying = true;
    document.body.style.overflow = "hidden";
    const t: number[] = [];
    // Cadence preserved: letters in @0.6, line @1.34, subtitle @1.74,
    // exit + overlay slide @3.43 (Hero begins revealing behind curtain), done @4.30
    t.push(window.setTimeout(() => setPhase("playing"), 0));
    t.push(
      window.setTimeout(() => {
        notifyPreloaderReveal();
        setPhase("leaving");
      }, 3430),
    );
    t.push(
      window.setTimeout(() => {
        document.body.style.overflow = "";
        sessionStorage.setItem("preloaderSeen", "1");
        window.__preloaderPlaying = false;
        notifyPreloaderDone();
        setPhase("done");
      }, 4300),
    );
    timers.current = t;

    return () => {
      t.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
  }, [shouldReduceMotion]);

  if (phase === "pending" || phase === "done") return null;

  const leaving = phase === "leaving";

  return (
    <motion.div
      className="preloader-overlay"
      aria-hidden="true"
      initial={{ transform: "translate3d(0, 0, 0)" }}
      animate={{
        transform: leaving
          ? "translate3d(0, -100%, 0)"
          : "translate3d(0, 0, 0)",
      }}
      transition={
        leaving ? { duration: 0.8, ease: EASE_IN_OUT } : undefined
      }
    >
      <div className="preloader-grain" />
      <div className="preloader-content">
        <div className="preloader-brand">
          {BRAND.map((letter, i) => (
            <motion.span
              key={i}
              className="preloader-letter"
              initial="hidden"
              animate={leaving ? "out" : "visible"}
              variants={{
                hidden: {
                  opacity: 0,
                  transform: "translate3d(0, 24px, 0) scale(0.94)",
                  filter: "blur(6px)",
                },
                visible: {
                  opacity: 1,
                  transform: "translate3d(0, 0, 0) scale(1)",
                  filter: "blur(0px)",
                  transition: {
                    duration: 0.8,
                    ease: EASE_EDITORIAL,
                    delay: 0.6 + i * 0.08,
                  },
                },
                out: {
                  opacity: 0,
                  transform: "translate3d(0, 0, 0) scale(1.04)",
                  filter: "blur(4px)",
                  transition: {
                    duration: DURATION.reveal,
                    ease: EASE_OUT,
                    delay: i * 0.03,
                  },
                },
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        <motion.div
          className="preloader-line"
          initial="hidden"
          animate={leaving ? "out" : "visible"}
          variants={{
            hidden: { scaleX: 0 },
            visible: {
              scaleX: 1,
              transition: {
                duration: 0.6,
                ease: EASE_IN_OUT,
                delay: 1.34,
              },
            },
            out: {
              opacity: 0,
              transition: { duration: DURATION.modal, ease: EASE_OUT },
            },
          }}
        />

        <motion.p
          className="preloader-subtitle"
          initial="hidden"
          animate={leaving ? "out" : "visible"}
          variants={{
            hidden: {
              opacity: 0,
              transform: "translate3d(0, 14px, 0)",
            },
            visible: {
              opacity: 1,
              transform: "translate3d(0, 0, 0)",
              transition: {
                duration: 0.5,
                ease: EASE_EDITORIAL,
                delay: 1.74,
              },
            },
            out: {
              opacity: 0,
              transition: { duration: DURATION.modal, ease: EASE_OUT },
            },
          }}
        >
          {SUBTITLE}
        </motion.p>
      </div>
    </motion.div>
  );
}

/** Syncs Hero entrance with the session preloader without causing a
 *  visible flash-to-hidden when the preloader is skipped. */
export function usePreloaderState(): PreloaderState {
  return useSyncExternalStore(
    subscribePreloader,
    getPreloaderSnapshot,
    getPreloaderServerSnapshot,
  );
}
