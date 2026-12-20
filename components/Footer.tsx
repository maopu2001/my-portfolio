import Link from "next/link";
import { CopyEmail } from "@/components/CopyEmail";
import { FadeIn } from "@/components/animations/FadeIn";
import { KineticArrow, KineticCTA } from "@/components/animations/KineticCTA";
import { MaskReveal } from "@/components/animations/MaskReveal";
import { RuleDraw } from "@/components/animations/RuleDraw";
import {
  GithubIcon,
  LinkedinIcon,
  OrcidIcon,
  FacebookIcon,
} from "@/components/icons/BrandIcons";
import { profile } from "@/lib/content";

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-background/80 transition-colors max-md:pb-24">
      <RuleDraw />
      {/* Big CTA band — monumental masked display reveal + magnetic CTA */}
      <div className="px-6 py-16 text-center sm:py-20">
        <FadeIn direction="up" distance={10}>
          <p className="mb-3 font-mono text-[0.68rem] font-semibold tracking-widest text-accent-strong uppercase sm:text-xs">
            Academic &amp; Research Inquiries
          </p>
        </FadeIn>
        <h2 className="font-serif text-3xl leading-[0.95] font-bold tracking-tight text-foreground uppercase sm:text-5xl lg:text-6xl">
          <MaskReveal delay={0.08}>Let&apos;s Connect</MaskReveal>
        </h2>
        <FadeIn direction="up" distance={14} delay={0.18}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <KineticCTA>
              <Link
                href="/contact"
                className="kinetic-trigger inline-flex items-center gap-1.5 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md shadow-accent/25 transition-[translate,scale,background-color,box-shadow] duration-(--duration-hover) ease-out hover:-translate-y-0.5 hover:bg-primary-hover active:scale-[0.97]"
              >
                <span>Get in Touch</span>
                <KineticArrow glyph="→" />
              </Link>
            </KineticCTA>
            <CopyEmail />
          </div>
        </FadeIn>
      </div>

      {/* Link rows */}
      <div className="border-t border-border px-6 py-8">
        <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-left max-md:text-center">
            <p className="font-serif text-base font-semibold text-foreground">
              {profile.name}
            </p>
            <p className="text-xs text-faint">{profile.headline}</p>
          </div>

          <nav
            className="flex flex-col items-center justify-center gap-2 text-xs text-muted-foreground"
            aria-label="Footer"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5">
              <Link
                href="/projects"
                className="transition-colors hover:text-accent-strong"
              >
                Projects
              </Link>
              <Link
                href="/research"
                className="transition-colors hover:text-accent-strong"
              >
                Research
              </Link>
              <Link
                href="/experiments"
                className="transition-colors hover:text-accent-strong"
              >
                Experiments
              </Link>
              <Link
                href="/journey"
                className="transition-colors hover:text-accent-strong"
              >
                Journey
              </Link>
              <Link
                href="/about"
                className="transition-colors hover:text-accent-strong"
              >
                About
              </Link>
              <Link
                href="/cv"
                className="transition-colors hover:text-accent-strong"
              >
                CV
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5">
              <a
                href={profile.socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-strong"
              >
                <GithubIcon className="size-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.socialLinks.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-strong"
              >
                <LinkedinIcon className="size-3.5" />
                <span>LinkedIn</span>
              </a>
              {profile.socialLinks.orcid && (
                <a
                  href={profile.socialLinks.orcid}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-strong"
                >
                  <OrcidIcon className="size-3.5" />
                  <span>ORCID</span>
                </a>
              )}
              {profile.socialLinks.facebook && (
                <a
                  href={profile.socialLinks.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-strong"
                >
                  <FacebookIcon className="size-3.5" />
                  <span>Facebook</span>
                </a>
              )}
            </div>
          </nav>
        </div>

        <div className="mx-auto mt-8 max-w-4xl border-t border-border pt-6 text-center text-xs text-faint">
          <p>
            © {CURRENT_YEAR} {profile.name}. Academic &amp; Technical
            Portfolio.
          </p>
        </div>
      </div>
    </footer>
  );
}
