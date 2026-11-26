"use client";

import Link from "next/link";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { usePreloaderDone } from "@/components/Preloader";
import { profile } from "@/lib/content";

export function Hero() {
  const revealed = usePreloaderDone();

  return (
    <section className="mb-10 sm:mb-16">
      {/* key forces a remount on reveal so the stagger replays after the preloader */}
      <StaggerContainer
        key={revealed ? "live" : "hold"}
        hold={!revealed}
        staggerDelay={0.1}
        className="flex flex-col gap-4 sm:gap-6"
      >
        {/* Status Pill Badge */}
        <StaggerItem>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1 font-mono text-[0.7rem] font-medium text-muted-foreground shadow-sm backdrop-blur-md transition-transform duration-300 hover:scale-105 sm:px-4 sm:py-1.5 sm:text-xs">
            <span className="size-2 shrink-0 animate-ping rounded-full bg-accent" />
            <span className="font-semibold text-accent-strong">
              B.Sc. (Engg.) in CSE
            </span>
            <span className="text-faint">|</span>
            <span className="truncate">Software &amp; Vision</span>
          </div>
        </StaggerItem>

        {/* Name Title */}
        <StaggerItem>
          <div className="space-y-1 sm:space-y-2">
            <h2 className="font-serif text-base text-faint sm:text-lg">
              Hello, I am
            </h2>
            <h1 className="font-serif text-3xl leading-tight font-bold tracking-tight text-foreground sm:text-6xl sm:leading-none lg:text-7xl">
              <span className="text-accent-strong">{profile.name}.</span>
            </h1>
          </div>
        </StaggerItem>

        {/* Headline */}
        <StaggerItem>
          <p className="max-w-3xl font-sans text-lg leading-snug font-semibold text-foreground sm:text-2xl lg:text-3xl">
            {profile.headline}
          </p>
        </StaggerItem>

        {/* Intros */}
        <StaggerItem>
          <div className="max-w-2xl space-y-2 text-sm leading-relaxed text-muted-foreground sm:space-y-3 sm:text-lg">
            <p>{profile.intro}</p>
            <p className="font-mono text-xs text-faint sm:text-sm">
              {profile.subIntro}
            </p>
          </div>
        </StaggerItem>

        {/* Action Buttons */}
        <StaggerItem>
          <div className="flex flex-wrap items-center gap-2.5 pt-2 sm:gap-3 sm:pt-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-md shadow-accent/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 sm:px-6 sm:py-3 sm:text-sm"
            >
              Explore Projects →
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-medium text-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-strong sm:px-6 sm:py-3 sm:text-sm"
            >
              About Me
            </Link>
            <Link
              href="/cv"
              className="inline-flex items-center gap-1 rounded-full border border-border px-3.5 py-2 font-mono text-[0.72rem] text-muted-foreground transition-colors hover:border-accent hover:text-foreground active:scale-95 sm:px-4 sm:py-2.5 sm:text-xs"
            >
              CV ↗
            </Link>
          </div>
        </StaggerItem>
      </StaggerContainer>
    </section>
  );
}
