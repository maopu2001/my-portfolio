import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { KineticArrow } from "@/components/animations/KineticCTA";
import { Marquee } from "@/components/animations/Marquee";
import { MetricRoll } from "@/components/animations/MetricRoll";
import { RuleDraw } from "@/components/animations/RuleDraw";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import {
  TimelineEntry,
  TimelineSpine,
} from "@/components/animations/TimelineSpine";
import { FeaturedProjectCard } from "@/components/FeaturedProjectCard";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import {
  profile,
  projects,
  publications,
  skillGroups,
  timeline,
} from "@/lib/content";
import { STAGGER } from "@/lib/motion";

export const metadata: Metadata = {
  title: `${profile.name} — Aspiring CSE Lecturer & Computer Vision Researcher`,
  description: `${profile.name} — B.Sc. (Engg.) in CSE (Rank 1st, CGPA 3.96/4.00) from RMSTU, IEEE PECCII 2026 author, Computer Vision researcher, and aspiring university Lecturer.`,
  alternates: {
    canonical: "/",
  },
};

const academicMarqueeItems = [
  "UGC Merit Scholar 2025",
  "ITEE FE Level-2 Passer",
  "Guest Lecturer · Higher Math",
  "2× ICPC Regional Finalist",
  "2× NUMO Top 10 Finalist",
  "C/C++ · Python · Java",
];

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const recentTimeline = timeline.slice(0, 3);

  return (
    <>
      <Hero />

      {/* HIGHLIGHTS MARQUEE */}
      <div className="marquee-mask my-8 overflow-hidden border-y border-border bg-card/80 py-1.5 shadow-sm backdrop-blur-md sm:py-3">
        <Marquee speed={45} className="rounded-full">
          {academicMarqueeItems.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-2 sm:px-4 py-1 sm:py-1.5 font-mono text-[0.6rem] sm:text-xs text-foreground"
            >
              <span className="size-1.5 rounded-full bg-primary" />
              <span>{item}</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ACADEMIC PROFILE, TEACHING & RESEARCH */}
      <Section
        id="academia"
        title="Academic Profile & Research"
        subtitle="Credentials, teaching background, and published research."
        action={
          <Link
            href="/research"
            className="kinetic-trigger inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-[scale,border-color] duration-(--duration-hover) ease-out hover:border-accent active:scale-[0.97]"
          >
            <span>Full Research</span>
            <KineticArrow glyph="→" />
          </Link>
        }
      >
        <div className="space-y-6">
          {/* Opposing bookend bento row */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Education & Honors */}
            <FadeIn direction="right" distance={24}>
              <SpotlightCard className="h-full space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between pb-2">
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      Education &amp; Honors
                    </h3>
                    <span className="font-mono text-xs font-semibold text-accent-strong">
                      <MetricRoll
                        value={Number(profile.education.cgpa)}
                        decimals={2}
                      />{" "}
                      / {profile.education.scale}
                    </span>
                  </div>
                  <RuleDraw delay={0.14} />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">
                    {profile.education.degree}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {profile.education.institution} ({profile.education.period})
                  </p>
                </div>
                <ul className="list-inside list-disc space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                  <li>
                    1st position in <MetricRoll value={7} /> semesters;{" "}
                    <MetricRoll value={4} decimals={2} /> GPA in 3 consecutive
                    terms
                  </li>
                  <li>
                    UGC Merit Scholarship 2025 &amp; ITEE FE (Level-2) Passer
                  </li>
                  <li>
                    2× ICPC Dhaka Regionalist &amp; 2× NUMO Top 10 Finalist
                  </li>
                </ul>
              </SpotlightCard>
            </FadeIn>

            {/* Teaching Experience & Course Readiness */}
            <FadeIn direction="left" distance={24} delay={0.06}>
              <SpotlightCard className="h-full space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div>
                  <div className="flex items-center justify-between pb-2">
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      Teaching &amp; Courses
                    </h3>
                    <Link
                      href="/about"
                      className="kinetic-trigger inline-flex items-center gap-1 font-mono text-xs text-accent-strong hover:underline"
                    >
                      <span>About &amp; Vision</span>
                      <KineticArrow glyph="→" />
                    </Link>
                  </div>
                  <RuleDraw delay={0.18} />
                </div>
                {profile.teachingExperience.map((exp) => (
                  <div key={exp.role} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-foreground">
                        {exp.role}
                      </p>
                      <span className="font-mono text-[0.7rem] text-faint">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-accent-strong">
                      {exp.institution}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {exp.topics.join(" · ")}
                    </p>
                  </div>
                ))}
                <div className="border-t border-border pt-3">
                  <p className="mb-2 font-mono text-[0.7rem] font-semibold tracking-wider text-faint uppercase">
                    Interested to Teach
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.teachingInterests.map((course) => (
                      <span
                        key={course}
                        className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[0.68rem] text-foreground"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </FadeIn>
          </div>

          {/* Publication & Thesis Spotlight: subtle scale settle */}
          <div className="grid gap-6 lg:grid-cols-2">
            {publications.map((pub) => (
              <FadeIn
                key={pub.title}
                direction="none"
                scale={0.96}
                delay={0.08}
              >
                <SpotlightCard className="flex h-full flex-col justify-between space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="rounded-full border border-border bg-primary/10 px-2.5 py-0.5 font-semibold text-accent-strong">
                        {pub.publisher} {pub.year}
                      </span>
                      <span className="text-faint">{pub.location}</span>
                    </div>
                    <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">
                      {pub.title}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      PECCII {pub.year}
                      {pub.pages ? `, pp. ${pub.pages}` : ""} · Corresponding
                      author
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
                    {pub.ieeeXploreUrl && (
                      <a
                        href={pub.ieeeXploreUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="kinetic-trigger inline-flex items-center gap-1 font-semibold text-accent-strong hover:underline"
                      >
                        <span>IEEE Xplore</span>
                        <KineticArrow glyph="↗" diagonal />
                      </a>
                    )}
                    <Link
                      href="/research"
                      className="kinetic-trigger inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline"
                    >
                      <span>BibTeX &amp; Abstract</span>
                      <KineticArrow glyph="→" />
                    </Link>
                  </div>
                </SpotlightCard>
              </FadeIn>
            ))}

            <FadeIn direction="none" scale={0.96} delay={0.14}>
              <SpotlightCard className="flex h-full flex-col justify-between space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-semibold text-accent-strong">
                      Undergraduate Thesis
                    </span>
                    <span className="text-faint">{profile.thesis.period}</span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">
                    {profile.thesis.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    <MetricRoll value={5239} /> LIVECell frames, 7 models,
                    SQAFormer <MetricRoll value={0.9342} decimals={4} /> AUROC
                    (DeLong p &lt; 0.001).
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
                  {profile.thesis.projectSlug && (
                    <Link
                      href={`/projects/${profile.thesis.projectSlug}`}
                      className="kinetic-trigger inline-flex items-center gap-1 font-semibold text-accent-strong hover:underline"
                    >
                      <span>Thesis Case Study</span>
                      <KineticArrow glyph="→" />
                    </Link>
                  )}
                  <Link
                    href="/research"
                    className="kinetic-trigger inline-flex items-center gap-1 text-muted-foreground hover:text-foreground hover:underline"
                  >
                    <span>Full Summary</span>
                    <KineticArrow glyph="→" />
                  </Link>
                </div>
              </SpotlightCard>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* SELECTED WORK: alternating L/R shutter wipes */}
      <Section
        id="projects"
        title="Selected Work"
        subtitle="Thesis research and flagship software systems."
        action={
          <Link
            href="/projects"
            className="kinetic-trigger inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-[scale,border-color] duration-(--duration-hover) ease-out hover:border-accent active:scale-[0.97]"
          >
            <span>All Projects ({projects.length})</span>
            <KineticArrow glyph="→" />
          </Link>
        }
      >
        <div className="space-y-8 overflow-x-clip">
          {featuredProjects.map((project, idx) => (
            <FeaturedProjectCard
              key={project.slug}
              project={project}
              index={idx}
            />
          ))}
        </div>
      </Section>

      {/* CORE SKILLS: diagonal wave cards + cascading pills */}
      <Section
        id="tech"
        title="Skills"
        subtitle="Languages, ML tooling, and systems technologies."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => {
            const diagDelay =
              (Math.floor(idx / 3) + (idx % 3)) * STAGGER.normal;
            return (
              <FadeIn
                key={group.category}
                direction="none"
                scale={0.95}
                delay={diagDelay}
              >
                <div className="h-full rounded-2xl border border-border bg-card p-5 shadow-sm transition-[translate,border-color] duration-(--duration-hover) ease-out hover:-translate-y-0.5 hover:border-accent/40">
                  <div className="mb-3">
                    <h3 className="pb-2 font-serif text-base font-bold text-foreground">
                      {group.category}
                    </h3>
                    <RuleDraw delay={diagDelay + 0.08} />
                  </div>
                  <StaggerContainer
                    staggerDelay={STAGGER.pill}
                    initialDelay={diagDelay + 0.06}
                    className="flex flex-wrap gap-1.5"
                  >
                    {group.skills.map((skill) => (
                      <StaggerItem
                        key={skill.name}
                        offsetY={6}
                        scale={0.92}
                        duration={0.28}
                      >
                        <span className="inline-block rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[0.68rem] text-foreground">
                          {skill.name}
                        </span>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </Section>

      {/* RECENT MILESTONES: scroll-linked TimelineSpine + side-slide entries */}
      <Section
        id="journey"
        title="Recent Milestones"
        action={
          <Link
            href="/journey"
            className="kinetic-trigger inline-flex items-center gap-1 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-[scale,border-color] duration-(--duration-hover) ease-out hover:border-accent active:scale-[0.97]"
          >
            <span>Full Journey</span>
            <KineticArrow glyph="→" />
          </Link>
        }
      >
        <TimelineSpine className="ml-3 space-y-6 pl-6">
          {recentTimeline.map((item) => (
            <TimelineEntry
              key={item.year}
              dotClassName="-left-[30.5px] size-3.5"
            >
              <span className="font-mono text-xs font-semibold text-accent-strong">
                {item.year}
              </span>
              <h3 className="mt-0.5 font-serif text-lg font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </TimelineEntry>
          ))}
        </TimelineSpine>
      </Section>
    </>
  );
}
