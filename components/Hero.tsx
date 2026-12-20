"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Portrait } from "@/components/Portrait";
import { ApertureReveal } from "@/components/animations/ApertureReveal";
import { KineticArrow, KineticCTA } from "@/components/animations/KineticCTA";
import { MaskReveal } from "@/components/animations/MaskReveal";
import { usePreloaderState } from "@/components/Preloader";
import { profile } from "@/lib/content";
import { BEAT, EASE_EDITORIAL, revealTransform } from "@/lib/motion";

export function Hero() {
  const preloaderState = usePreloaderState();
  const shouldReduceMotion = useReducedMotion();
  const hold = preloaderState === "hold";
  const skipInitial = preloaderState === "static";

  const softEnter = (delay: number, y = 14, scale = 1) => ({
    initial: skipInitial
      ? false
      : {
          opacity: 0,
          transform: revealTransform(
            0,
            shouldReduceMotion ? 0 : y,
            shouldReduceMotion ? 1 : scale,
          ),
        },
    animate: hold
      ? {
          opacity: 0,
          transform: revealTransform(
            0,
            shouldReduceMotion ? 0 : y,
            shouldReduceMotion ? 1 : scale,
          ),
        }
      : {
          opacity: 1,
          transform: revealTransform(0, 0, 1),
          transition: {
            duration: shouldReduceMotion ? BEAT.micro : BEAT.editorial,
            delay: shouldReduceMotion ? 0 : delay,
            ease: EASE_EDITORIAL,
          },
        },
  });

  return (
    <section className="@container">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-0 gap-y-1 max-[374px]:gap-y-[1.16cqi] sm:gap-x-6 sm:gap-y-1.5 md:gap-x-8 md:gap-y-0 lg:gap-x-12">
        {/* Status Pill Badge */}
        <motion.div
          {...softEnter(0, 10, 0.94)}
          className="col-span-2 mb-2.5 max-[374px]:mb-[2.92cqi] md:col-span-1 md:col-start-1 md:row-start-1 md:mb-6"
        >
          <div className="inline-flex w-fit max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-full border border-border bg-card/90 px-3.5 py-1 font-mono text-[0.6rem] font-medium text-muted-foreground shadow-sm backdrop-blur-md max-[374px]:gap-x-[2.33cqi] max-[374px]:px-[4.08cqi] max-[374px]:py-[1.16cqi] max-[374px]:text-[2.8cqi] sm:px-4 sm:py-1.5 sm:text-xs">
            <span className="inline-flex items-center gap-1.5 max-[374px]:gap-[1.75cqi]">
              <span className="size-1.5 shrink-0 rounded-full bg-accent motion-safe:animate-pulse max-[374px]:size-[1.75cqi] sm:size-2" />
              <span className="font-semibold text-accent-strong">
                B.Sc. (Engg.) in CSE
              </span>
            </span>
            <span className="text-faint">|</span>
            <span>Aspiring University Lecturer</span>
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.div
          {...softEnter(0.05, 10)}
          className="md:col-start-1 md:row-start-2 md:mb-2"
        >
          <h2 className="font-serif text-xs text-faint max-[374px]:text-[3.5cqi] sm:text-base lg:text-lg">
            Hello, I am
          </h2>
        </motion.div>

        {/* Borderless Glowing Portrait: Shutter wipe + subtle scroll parallax */}
        <div className="col-start-2 row-span-3 row-start-2 self-center justify-self-end md:row-span-6 md:row-start-1">
          <Portrait
            variant="headshot"
            priority
            className="-mr-2 size-26 max-[374px]:mr-[-2.33cqi] max-[374px]:size-[30.32cqi] sm:mr-0 sm:size-32 md:size-44 lg:size-56"
          />
        </div>

        {/* Name Title: crisp masked baseline emergence */}
        <div className="@container min-w-0 md:col-start-1 md:row-start-3 md:mb-5">
          <h1 className="font-serif text-[clamp(0.875rem,9.4cqi,4rem)] leading-tight font-bold tracking-tight whitespace-nowrap text-foreground md:leading-none">
            <MaskReveal
              trigger="mount"
              hold={hold}
              skipInitial={skipInitial}
              delay={0.1}
            >
              <span className="text-accent-strong">{profile.name}.</span>
            </MaskReveal>
          </h1>
        </div>

        {/* Headline: staggered baseline emergence */}
        <div className="@container min-w-0 md:col-start-1 md:row-start-4 md:mb-6">
          <p className="font-sans text-[clamp(0.5rem,5cqi,1.625rem)] leading-snug font-semibold tracking-tight whitespace-nowrap text-foreground sm:tracking-normal">
            <MaskReveal
              trigger="mount"
              hold={hold}
              skipInitial={skipInitial}
              delay={0.18}
            >
              {profile.headline}
            </MaskReveal>
          </p>
        </div>

        {/* Intros */}
        <motion.div
          {...softEnter(0.28, 12)}
          className="col-span-2 mt-3 min-w-0 max-[374px]:mt-[3.5cqi] md:col-span-1 md:col-start-1 md:row-start-5 md:mt-0 md:mb-6"
        >
          <div className="max-w-2xl space-y-2 text-xs leading-relaxed text-muted-foreground max-[374px]:space-y-[2.33cqi] max-[374px]:text-[3.5cqi] sm:space-y-3 sm:text-base lg:text-lg">
            <p>{profile.intro}</p>
            <p className="font-mono text-[0.68rem] text-faint max-[374px]:text-[3.17cqi] sm:text-sm">
              {profile.subIntro}
            </p>
          </div>
        </motion.div>

        {/* Action Buttons: magnetic pull + dual arrow swap */}
        <motion.div
          {...softEnter(0.36, 12)}
          className="col-span-2 pt-2.5 max-[374px]:pt-[2.92cqi] md:col-span-1 md:col-start-1 md:row-start-6 md:pt-3"
        >
          <div className="flex flex-wrap items-center gap-2.5 max-[374px]:gap-[2.92cqi] sm:gap-3">
            <KineticCTA>
              <Link
                href="/research"
                className="kinetic-trigger inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground shadow-md shadow-accent/25 transition-[translate,scale,background-color,box-shadow] duration-(--duration-hover) ease-out hover:-translate-y-0.5 hover:bg-primary-hover active:scale-[0.97] max-[374px]:gap-[1.75cqi] max-[374px]:px-[5.83cqi] max-[374px]:py-[2.92cqi] max-[374px]:text-[3.5cqi] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>Research &amp; Thesis</span>
                <KineticArrow glyph="→" />
              </Link>
            </KineticCTA>
            <KineticCTA strength={3}>
              <Link
                href="/cv"
                className="kinetic-trigger inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-xs font-medium text-foreground shadow-sm transition-[translate,scale,border-color,color] duration-(--duration-hover) ease-out hover:-translate-y-0.5 hover:border-accent hover:text-accent-strong active:scale-[0.97] max-[374px]:gap-[1.75cqi] max-[374px]:px-[5.83cqi] max-[374px]:py-[2.92cqi] max-[374px]:text-[3.5cqi] sm:px-6 sm:py-3 sm:text-sm"
              >
                <span>Curriculum Vitae</span>
                <KineticArrow glyph="↗" diagonal />
              </Link>
            </KineticCTA>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
