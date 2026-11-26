"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Palette, Check } from "lucide-react";
import {
  DEFAULT_PALETTE,
  PALETTES,
  usePalette,
  type PaletteId,
} from "@/lib/themes";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (updateCallback: () => void | Promise<void>) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

export function ThemeCustomizer({ className }: { className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { setTheme, resolvedTheme } = useTheme();
  const [currentPalette, setCurrentPalette] = usePalette();
  const mounted = useMounted();

  // Close on escape key and outside click
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  if (!mounted) {
    return (
      <div
        className={cn(
          "size-8 rounded-full border border-border bg-card",
          className,
        )}
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  const runWithTransition = (
    nextStateAction: () => void,
    transitionType: "light" | "dark" | "palette",
  ) => {
    if (
      typeof document === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      nextStateAction();
      return;
    }

    const doc = document as ViewTransitionDocument;
    if (!doc.startViewTransition) {
      nextStateAction();
      return;
    }

    document.documentElement.getAnimations().forEach((anim) => anim.cancel());
    document.documentElement.setAttribute(
      "data-theme-transition",
      transitionType,
    );

    const rect = triggerRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    const transition = doc.startViewTransition(() => {
      nextStateAction();
    });

    let activeAnim: Animation | null = null;

    transition.ready.then(() => {
      if (transitionType === "light") {
        activeAnim = document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 450,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
            fill: "forwards",
          },
        );
      } else if (transitionType === "dark") {
        activeAnim = document.documentElement.animate(
          {
            clipPath: [
              `circle(${endRadius}px at ${x}px ${y}px)`,
              `circle(0px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 450,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-old(root)",
            fill: "forwards",
          },
        );
      } else {
        // Palette cross-fade
        activeAnim = document.documentElement.animate(
          { opacity: [0.3, 1] },
          {
            duration: 250,
            easing: "ease-out",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      }
    });

    transition.finished.finally(() => {
      if (activeAnim) activeAnim.cancel();
      document.documentElement.removeAttribute("data-theme-transition");
    });
  };

  const handleModeChange = (nextMode: "light" | "dark") => {
    if (nextMode === resolvedTheme) return;
    runWithTransition(() => setTheme(nextMode), nextMode);
  };

  const handlePaletteChange = (paletteId: PaletteId) => {
    if (paletteId === currentPalette) return;
    runWithTransition(() => setCurrentPalette(paletteId), "palette");
  };

  const activePaletteMeta =
    PALETTES.find((p) => p.id === currentPalette) ?? PALETTES[0];

  return (
    <div ref={containerRef} className={cn("relative inline-block", className)}>
      {/* Trigger Button */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group relative flex size-8 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all duration-200 hover:border-accent hover:text-accent-strong focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-95"
        aria-label="Customize theme & palette"
        aria-expanded={isOpen}
        aria-haspopup="true"
        title="Theme settings"
      >
        {isDark ? (
          <Moon className="size-4 text-accent-strong transition-transform duration-300 group-hover:-rotate-12" />
        ) : (
          <Sun className="size-4 text-accent-strong transition-transform duration-300 group-hover:rotate-45" />
        )}
        {/* Palette dot indicator */}
        <span
          className="absolute -right-0.5 -bottom-0.5 size-2 rounded-full shadow-xs ring-1 ring-background"
          style={{ backgroundColor: activePaletteMeta.primaryColor }}
          aria-hidden="true"
        />
      </button>

      {/* Popover Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Theme settings"
          className="absolute top-full right-0 z-50 mt-2 w-72 animate-in rounded-2xl border border-border bg-card p-4 shadow-xl backdrop-blur-xl duration-150 zoom-in-95 fade-in"
        >
          {/* Header */}
          <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <Palette className="size-4 text-accent-strong" />
              <span className="font-mono text-xs font-semibold tracking-wider text-foreground uppercase">
                Theme System
              </span>
            </div>
          </div>

          {/* Axis 1: Color Scheme / Mode */}
          <div className="mb-4 space-y-2">
            <p className="block font-mono text-[0.7rem] font-medium text-muted-foreground">
              COLOR MODE
            </p>
            <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-muted/50 p-1">
              <button
                type="button"
                onClick={() => handleModeChange("light")}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all duration-150 active:scale-95",
                  !isDark
                    ? "bg-card font-semibold text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
                aria-pressed={!isDark}
              >
                <Sun className="size-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("dark")}
                className={cn(
                  "flex cursor-pointer items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-all duration-150 active:scale-95",
                  isDark
                    ? "bg-card font-semibold text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
                aria-pressed={isDark}
              >
                <Moon className="size-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          {/* Axis 2: Palette Selection */}
          <div className="space-y-2">
            <p className="block font-mono text-[0.7rem] font-medium text-muted-foreground">
              COLOR PALETTE
            </p>
            <div className="space-y-1.5">
              {PALETTES.map((palette) => {
                const isSelected = currentPalette === palette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => handlePaletteChange(palette.id)}
                    className={cn(
                      "group flex w-full cursor-pointer items-center justify-between rounded-xl border p-2.5 text-left transition-all duration-150 active:scale-[0.99]",
                      isSelected
                        ? "border-accent bg-accent/10 shadow-xs"
                        : "border-border hover:border-accent/40 hover:bg-muted/40",
                    )}
                    aria-pressed={isSelected}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {/* Swatch Pill */}
                      <div className="flex shrink-0 -space-x-1">
                        <span
                          className="size-4 rounded-full border border-background shadow-xs"
                          style={{ backgroundColor: palette.primaryColor }}
                          aria-hidden="true"
                        />
                        <span
                          className="size-4 rounded-full border border-background shadow-xs"
                          style={{ backgroundColor: palette.secondaryColor }}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={cn(
                              "text-xs leading-none font-medium",
                              isSelected
                                ? "font-semibold text-foreground"
                                : "text-muted-foreground group-hover:text-foreground",
                            )}
                          >
                            {palette.name}
                          </span>
                          {palette.id === DEFAULT_PALETTE && (
                            <span className="rounded-full border border-border bg-muted px-1.5 py-0.5 font-mono text-[0.6rem] text-muted-foreground">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-[0.65rem] text-muted-foreground">
                          {palette.description}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="ml-2 size-4 shrink-0 text-accent-strong" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
