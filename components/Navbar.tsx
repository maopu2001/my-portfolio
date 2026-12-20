"use client";

import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Home, FolderGit2, BookOpen, User, Mail, Search } from "lucide-react";
import { openCommandPalette } from "@/components/CommandPalette";
import { ThemeCustomizer } from "@/components/ThemeCustomizer";
import { profile } from "@/lib/content";
import { Portrait } from "./Portrait";
import { cn } from "cn";

// Complete desktop navigation items (Home is represented by brand logo)
const DESKTOP_NAV_ITEMS = [
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Journey", href: "/journey" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const MOBILE_NAV_ITEMS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Research", href: "/research", icon: BookOpen },
  { label: "Projects", href: "/projects", icon: FolderGit2 },
  { label: "About", href: "/about", icon: User },
  { label: "Contact", href: "/contact", icon: Mail },
];

function isLinkActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

export function Navbar() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const dockTransform = useTransform(
    scrollY,
    [0, 64],
    ["scale(1)", "scale(0.985)"],
  );
  const dockShadow = useTransform(
    scrollY,
    [0, 64],
    [
      "0 4px 12px -4px rgba(0, 0, 0, 0.08)",
      "0 12px 28px -8px rgba(0, 0, 0, 0.22)",
    ],
  );
  const navRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const prevActiveRef = useRef<number | null>(null);

  const activeIndex = DESKTOP_NAV_ITEMS.findIndex((item) =>
    isLinkActive(pathname, item.href),
  );

  useLayoutEffect(() => {
    const nav = navRef.current;
    const overlay = overlayRef.current;
    if (!nav || !overlay) return;

    const updateClip = (shouldSlide: boolean) => {
      if (activeIndex === -1) {
        overlay.dataset.active = "false";
        return;
      }
      const el = linkRefs.current[activeIndex];
      if (!el) return;

      const left = el.offsetLeft;
      const right = Math.max(
        0,
        nav.offsetWidth - (el.offsetLeft + el.offsetWidth),
      );

      overlay.dataset.noSlide = shouldSlide ? "false" : "true";
      overlay.style.clipPath = `inset(0 ${right}px 0 ${left}px round 9999px)`;
      overlay.dataset.active = "true";
    };

    const prev = prevActiveRef.current;
    const shouldSlide =
      prev !== null &&
      prev !== -1 &&
      activeIndex !== -1 &&
      prev !== activeIndex;
    updateClip(shouldSlide);
    prevActiveRef.current = activeIndex;

    const ro = new ResizeObserver(() => updateClip(false));
    ro.observe(nav);
    return () => ro.disconnect();
  }, [activeIndex]);

  return (
    <>
      {/* 1. DESKTOP FLOATING NAVBAR (lg+) - Full, spacious, comfortable proportions */}
      <header className="fixed inset-x-0 top-5 z-50 flex justify-center px-4 max-lg:hidden">
        <div className="absolute inset-x-0 -top-5 h-22 bg-linear-to-b from-background to-background/0" />
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { transform: dockTransform, boxShadow: dockShadow }
          }
          className="flex h-12 items-center justify-between gap-6 rounded-full border border-border bg-background/92 px-2.5 backdrop-blur-xl transition-[border-color] duration-(--duration-hover) ease-out hover:border-accent/50 xl:gap-8"
        >
          {/* Logo / Home Link */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-foreground"
            aria-label={`${profile.name} Home`}
          >
            <Portrait variant="header" priority className="size-8" />
            <span
              className={cn(
                "font-mono text-sm font-semibold tracking-tight transition-colors duration-(--duration-hover) ease-out group-hover:text-accent-strong xl:text-base",
                isLinkActive(pathname, "/") &&
                  "text-accent-strong brightness-80 dark:brightness-120 hover:brightness-100 dark:hover:brightness-100",
              )}
            >
              {profile.name}
            </span>
          </Link>

          {/* Primary Navigation Links with pure-CSS clip-path sliding active pill */}
          <nav
            ref={navRef}
            className="relative flex items-center gap-1.5"
            aria-label="Main Navigation"
          >
            {DESKTOP_NAV_ITEMS.map((item, i) => {
              const active = i === activeIndex;
              return (
                <Link
                  key={item.href}
                  ref={(node) => {
                    linkRefs.current[i] = node;
                  }}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="rounded-full px-4 py-2 text-xs font-medium text-muted-foreground transition-[color,background-color] duration-(--duration-hover) ease-out hover:bg-muted hover:text-foreground"
                >
                  {item.label}
                </Link>
              );
            })}

            {/* Duplicate active-styled copy clipped to active tab bounds (off main thread) */}
            <div
              ref={overlayRef}
              aria-hidden="true"
              data-active={activeIndex === -1 ? "false" : "true"}
              data-no-slide="true"
              className="nav-pill-overlay pointer-events-none absolute inset-0 flex items-center gap-1.5 bg-primary text-primary-foreground shadow-sm shadow-accent/25 data-[active=false]:opacity-0 data-[active=true]:opacity-100"
            >
              {DESKTOP_NAV_ITEMS.map((item) => (
                <span
                  key={item.href}
                  className="rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap"
                >
                  {item.label}
                </span>
              ))}
            </div>
          </nav>

          {/* Utility Cluster: Search + Theme + CV */}
          <div className="flex items-center gap-2.5 border-l border-border/80 pl-3">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open command palette (Press ⌘K)"
              className="flex cursor-pointer items-center gap-2 rounded-full border border-border bg-muted/60 px-3.5 py-1.5 font-mono text-xs text-muted-foreground transition-[scale,border-color,color] duration-(--duration-hover) ease-out hover:border-accent hover:text-foreground active:scale-[0.97]"
            >
              <Search className="size-3.5 text-muted-foreground" />
              <span className="text-xs">Search</span>
              <kbd className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[0.62rem] text-faint">
                ⌘K
              </kbd>
            </button>

            <ThemeCustomizer />

            <Link
              href="/cv"
              className="rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-foreground transition-[scale,border-color,color] duration-(--duration-hover) ease-out hover:border-accent hover:text-accent-strong active:scale-[0.97]"
            >
              CV ↗
            </Link>
          </div>
        </motion.div>
      </header>

      {/* 2. MOBILE TOP BAR (Mobile only: Logo on left + Search & Theme on right) */}
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex items-center justify-between px-4 lg:hidden">
        <div className="absolute inset-x-0 -top-3 h-16 bg-linear-to-b from-background to-background/0" />
        <Link
          href="/"
          className="pointer-events-auto flex h-10 items-center gap-2 rounded-full border border-border bg-background/90 py-1.5 pr-4 pl-1.5 font-mono text-xs font-semibold text-foreground shadow-sm backdrop-blur-xl transition-transform duration-(--duration-press) ease-out active:scale-[0.97]"
          aria-label={`${profile.name} Home`}
        >
          <Portrait variant="header" priority className="size-7" />
          <span>{profile.name}</span>
        </Link>

        <div className="pointer-events-auto flex h-10 items-center gap-1.5 rounded-full border border-border bg-background/90 p-1 shadow-sm backdrop-blur-xl">
          <button
            type="button"
            onClick={openCommandPalette}
            aria-label="Search portfolio"
            className="flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-[scale,color] duration-(--duration-press) ease-out hover:text-foreground active:scale-[0.97]"
          >
            <Search className="size-4" />
          </button>
          <div className="m-0 size-8 flex-1 items-center justify-center p-0">
            <ThemeCustomizer />
          </div>
        </div>
      </header>

      {/* 3. MOBILE BOTTOM NAVIGATION (5 Core Tabs: Home, Research, Projects, About, Contact) */}
      <nav
        className="fixed inset-x-0 bottom-2.5 z-50 mx-auto max-w-md px-3 lg:hidden"
        aria-label="Mobile Navigation"
      >
        <div className="flex items-center justify-around rounded-full border border-border bg-background/95 px-1.5 py-1 pb-[calc(env(safe-area-inset-bottom)+0.3rem)] shadow-lg backdrop-blur-xl">
          {MOBILE_NAV_ITEMS.map((item) => {
            const active = isLinkActive(pathname, item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-1 transition-[scale,color] duration-(--duration-press) ease-out active:scale-[0.97] ${
                  active
                    ? "font-bold text-accent-strong"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon
                  className={`size-4 transition-transform duration-(--duration-hover) ease-out ${active ? "scale-110" : ""}`}
                />
                <span className="text-[0.65rem] leading-none font-medium tracking-tight">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="fixed inset-x-0 bottom-0 z-49 h-10 bg-linear-to-t from-background to-background/0" />
    </>
  );
}
