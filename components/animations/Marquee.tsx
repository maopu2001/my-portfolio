"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  direction?: "left" | "right";
  speed?: number;
  className?: string;
};

export function Marquee({
  children,
  direction = "left",
  speed = 45,
  className = "",
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry?.isIntersecting ?? true);
      },
      { threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const trackStyle = {
    "--marquee-duration": `${speed}s`,
    animationDirection: direction === "right" ? "reverse" : "normal",
  } as CSSProperties;

  return (
    <div
      ref={containerRef}
      data-paused={!inView ? "true" : undefined}
      className={`marquee-viewport flex overflow-hidden whitespace-nowrap ${className}`}
    >
      <div className="marquee-track flex shrink-0 items-center gap-6" style={trackStyle}>
        <div className="flex shrink-0 items-center gap-6">{children}</div>
        {/* Duplicate copy for the seamless loop — hidden from screen readers and reduced-motion */}
        <div
          className="marquee-duplicate flex shrink-0 items-center gap-6"
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}
