import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { ApertureReveal } from "@/components/animations/ApertureReveal";
import { FadeIn } from "@/components/animations/FadeIn";
import { MaskReveal } from "@/components/animations/MaskReveal";
import { RuleDraw } from "@/components/animations/RuleDraw";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import {
  GithubIcon,
  LinkedinIcon,
  OrcidIcon,
} from "@/components/icons/BrandIcons";
import { Portrait } from "@/components/Portrait";
import { Section } from "@/components/Section";
import { achievements, profile } from "@/lib/content";
import { STAGGER } from "@/lib/motion";

export const metadata: Metadata = {
  title: "About Me & Academic Vision",
  description:
    "M. Aktaruzzaman Opu — B.Sc. (Engg.) in CSE graduate (Rank 1st, CGPA 3.96/4.00) from RMSTU, IEEE PECCII 2026 author, Computer Vision researcher, and aspiring university Lecturer & professor.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${profile.name} — Academic Profile & Vision`,
    description:
      "B.Sc. (Engg.) in CSE (Rank 1st, CGPA 3.96/4.00), Computer Vision researcher, and aspiring university Lecturer & professor.",
    url: "https://maopu.com.bd/about",
  },
};

export default function AboutPage() {
  return (
    <>
      {/* WHO I AM */}
      <Section
        as="h1"
        title="About M. Aktaruzzaman Opu"
        subtitle="CSE graduate (Rank 1st), Computer Vision researcher, and aspiring university Lecturer."
      >
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-8 lg:gap-y-6">
          {/* Primary Portrait: shutter wipe + subtle parallax */}
          <ApertureReveal
            from="bottom"
            trigger="mount"
            parallaxOffset={18}
            className="mx-auto w-full max-w-xs lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:max-w-none"
          >
            <Portrait variant="primary" priority className="w-full" />
          </ApertureReveal>

          {/* Main Story Column */}
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:col-span-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                Who I Am
              </h2>
              <p>
                I completed my{" "}
                <strong className="text-foreground">
                  B.Sc. (Engg.) in CSE
                </strong>{" "}
                at{" "}
                <strong className="text-foreground">
                  Rangamati Science and Technology University (RMSTU)
                </strong>
                , graduating{" "}
                <strong className="text-accent-strong">Rank 1st</strong> with a{" "}
                <strong className="text-accent-strong">3.96 / 4.00 CGPA</strong>
                . I am a{" "}
                <strong className="text-foreground">
                  2025 UGC Merit Scholar
                </strong>{" "}
                and{" "}
                <strong className="text-foreground">
                  ITEE FE (Level-2) Full Passer
                </strong>
                , with peer-reviewed IEEE research, a Computer Vision thesis,
                and classroom experience teaching Higher Mathematics.
              </p>
              <p>
                Beyond academia and research, I build practical software and web
                tools for students, educators, and everyday problems. Explore
                the full list on the{" "}
                <Link
                  href="/projects"
                  className="font-medium text-accent-strong hover:underline"
                >
                  Projects page →
                </Link>
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                Academic Career &amp; Teaching Vision
              </h2>
              <div className="flex gap-4">
                <RuleDraw orientation="vertical" accent delay={0.1} />
                <blockquote className="font-serif text-lg text-foreground">
                  <MaskReveal delay={0.08}>“{profile.statement}”</MaskReveal>
                </blockquote>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {profile.longTermGoal}
              </p>

              {profile.teachingExperience.map((exp, idx) => (
                <div
                  key={idx}
                  className="space-y-1.5 rounded-xl border border-border bg-muted/40 p-4 text-xs"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-sans text-sm font-bold text-foreground">
                      {exp.role}
                    </span>
                    <span className="font-mono text-faint">{exp.period}</span>
                  </div>
                  <p className="font-medium text-accent-strong">
                    {exp.institution}, {exp.location}
                  </p>
                  <ul className="list-inside list-disc space-y-1 pt-1 text-muted-foreground">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="pt-1">
                <p className="mb-2 font-mono text-xs font-semibold text-foreground">
                  Core Undergraduate Courses Interested to Teach:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.teachingInterests.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-[0.7rem] text-foreground"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info Sidebar */}
          <div className="space-y-6 lg:col-span-4 lg:col-start-9 lg:row-start-2">
            <div className="space-y-3 rounded-2xl border border-border bg-card p-6 font-mono text-xs shadow-sm">
              <h3 className="border-b border-border pb-2 font-serif text-sm font-bold text-foreground">
                Education & Location
              </h3>
              <div>
                <span className="block text-faint">Degree</span>
                <span className="font-sans font-medium text-foreground">
                  {profile.education.degree}
                </span>
              </div>
              <div>
                <span className="block text-faint">Merit Standing</span>
                <span className="font-sans font-bold text-accent-strong">
                  {profile.education.meritStanding} (CGPA:{" "}
                  {profile.education.cgpa} / {profile.education.scale})
                </span>
              </div>
              <div>
                <span className="block text-faint">Institution</span>
                <span className="font-sans text-foreground">
                  {profile.education.institution}
                </span>
              </div>
              <div>
                <span className="block text-faint">Timeline</span>
                <span className="text-foreground">
                  {profile.education.period}
                </span>
              </div>
              <div>
                <span className="block text-faint">Location</span>
                <span className="text-foreground">
                  {profile.education.location}
                </span>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h3 className="border-b border-border pb-2 font-serif text-sm font-bold text-foreground">
                Direct Contact
              </h3>
              <div className="space-y-2.5 font-mono text-xs">
                <p className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="size-3.5 shrink-0 text-accent-strong" />
                  <a
                    href={profile.socialLinks.email}
                    className="truncate text-foreground hover:text-accent-strong hover:underline"
                  >
                    {profile.socialLinks.rawEmail}
                  </a>
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <GithubIcon className="size-3.5 shrink-0 text-accent-strong" />
                  <a
                    href={profile.socialLinks.github}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground hover:text-accent-strong hover:underline"
                  >
                    @maopu2001 ↗
                  </a>
                </p>
                <p className="flex items-center gap-2 text-muted-foreground">
                  <LinkedinIcon className="size-3.5 shrink-0 text-accent-strong" />
                  <a
                    href={profile.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="text-foreground hover:text-accent-strong hover:underline"
                  >
                    in/maopu ↗
                  </a>
                </p>
                {profile.socialLinks.orcid && (
                  <p className="flex items-center gap-2 text-muted-foreground">
                    <OrcidIcon className="size-3.5 shrink-0 text-accent-strong" />
                    <a
                      href={profile.socialLinks.orcid}
                      target="_blank"
                      rel="noreferrer"
                      className="text-foreground hover:text-accent-strong hover:underline"
                    >
                      ORCID:{" "}
                      {profile.socialLinks.orcid.replace(
                        "https://orcid.org/",
                        "",
                      )}{" "}
                      ↗
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* VERIFIED ACHIEVEMENTS & ACTIVITIES */}
      <Section
        id="achievements"
        title="Achievements & University Activities"
        subtitle="Verified academic milestones, leadership roles, and technical achievements."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {achievements.map((item, idx) => (
            <FadeIn
              key={idx}
              direction={idx % 2 === 0 ? "right" : "left"}
              distance={20}
              delay={Math.min(idx, 5) * STAGGER.editorial}
            >
              <SpotlightCard className="h-full space-y-2.5 rounded-2xl border border-border bg-card p-6 shadow-sm transition-[border-color] duration-(--duration-hover) ease-out hover:border-accent/50">
                <div className="flex items-center justify-between font-mono text-xs text-faint">
                  <span className="rounded-full border border-border bg-muted px-3 py-0.5 font-semibold text-accent-strong">
                    {item.category}
                  </span>
                  <span>{item.year}</span>
                </div>
                <h3 className="font-serif text-base font-bold text-foreground">
                  {item.title}
                </h3>
                {item.organization && (
                  <p className="font-mono text-xs text-faint">
                    {item.organization}
                  </p>
                )}
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </SpotlightCard>
            </FadeIn>
          ))}
        </div>
      </Section>
    </>
  );
}
