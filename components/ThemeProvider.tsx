"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { usePalette, type PaletteId } from "@/lib/themes";

const FAVICON_COLORS: Record<PaletteId, { light: string; dark: string }> = {
  oceanic: { light: "#0284c7", dark: "#38bdf8" },
  warm: { light: "#ff4d00", dark: "#ff6b2b" },
  heritage: { light: "#b46a55", dark: "#d97d64" },
};

function FaviconSync() {
  const { resolvedTheme } = useTheme();
  const [palette] = usePalette();

  React.useEffect(() => {
    const isDark = resolvedTheme === "dark";
    const bg = isDark ? "#0b1120" : "#fffcf3";
    const ring = isDark ? "#f8fafc" : "#1a2332";
    const dot =
      FAVICON_COLORS[palette]?.[isDark ? "dark" : "light"] ??
      (isDark ? "#38bdf8" : "#0284c7");

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${bg}"/><circle cx="32" cy="32" r="13" fill="none" stroke="${ring}" stroke-width="6"/><circle cx="47" cy="17" r="8" fill="${dot}"/></svg>`;

    const links =
      document.querySelectorAll<HTMLLinkElement>("link[rel='icon']");
    const href = `data:image/svg+xml,${encodeURIComponent(svg)}`;

    if (links.length > 0) {
      links.forEach((link) => {
        link.href = href;
      });
    } else {
      const link = document.createElement("link");
      link.rel = "icon";
      link.type = "image/svg+xml";
      link.href = href;
      document.head.appendChild(link);
    }
  }, [resolvedTheme, palette]);

  return null;
}

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <MotionConfig reducedMotion="user">
      <NextThemesProvider {...props}>
        <FaviconSync />
        {children}
      </NextThemesProvider>
    </MotionConfig>
  );
}
