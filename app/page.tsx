import type { Metadata } from "next";
import Link from "next/link";
import { Marquee } from "@/components/animations/Marquee";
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
      <div className="my-8 overflow-hidden rounded-full border border-border bg-card/80 p-1.5 sm:p-3 shadow-sm backdrop-blur-md">
        <Marquee speed={100} className="rounded-full">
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

      {/* ACADEMIC PROFILE, RESEARCH & TEACHING */}
      <Section
        id="academia"
        title="Academic Profile & Research"
        subtitle="Credentials, teaching background, and published research."
        action={
          <Link
            href="/research"
            className="rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-colors hover:border-accent"
          >
            Full Research →
          </Link>
        }
      >
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Education & Honors */}
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-serif text-lg font-bold text-foreground">
                  Education &amp; Honors
                </h3>
                <span className="font-mono text-xs font-semibold text-accent-strong">
                  {profile.education.cgpa} / {profile.education.scale}
                </span>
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
                  1st position in 7 semesters; 4.00 GPA in 3 consecutive terms
                </li>
                <li>
                  UGC Merit Scholarship 2025 &amp; ITEE FE (Level-2) Passer
                </li>
                <li>2× ICPC Dhaka Regionalist &amp; 2× NUMO Top 10 Finalist</li>
              </ul>
            </div>

            {/* Teaching Experience & Course Readiness */}
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-serif text-lg font-bold text-foreground">
                  Teaching &amp; Courses
                </h3>
                <Link
                  href="/about"
                  className="font-mono text-xs text-accent-strong hover:underline"
                >
                  About &amp; Vision →
                </Link>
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
            </div>
          </div>

          {/* Publication & Thesis Spotlight */}
          <div className="grid gap-6 lg:grid-cols-2">
            {publications.map((pub) => (
              <div
                key={pub.title}
                className="flex flex-col justify-between space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm"
              >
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
                      className="font-semibold text-accent-strong hover:underline"
                    >
                      IEEE Xplore ↗
                    </a>
                  )}
                  <Link
                    href="/research"
                    className="text-muted-foreground hover:text-foreground hover:underline"
                  >
                    BibTeX &amp; Abstract →
                  </Link>
                </div>
              </div>
            ))}

            <div className="flex flex-col justify-between space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm">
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
                  5,239 LIVECell frames, 7 models, SQAFormer 0.9342 AUROC
                  (DeLong p &lt; 0.001).
                </p>
              </div>
              <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
                {profile.thesis.projectSlug && (
                  <Link
                    href={`/projects/${profile.thesis.projectSlug}`}
                    className="font-semibold text-accent-strong hover:underline"
                  >
                    Thesis Case Study →
                  </Link>
                )}
                <Link
                  href="/research"
                  className="text-muted-foreground hover:text-foreground hover:underline"
                >
                  Full Summary →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* SELECTED WORK */}
      <Section
        id="projects"
        title="Selected Work"
        subtitle="Thesis research and flagship software systems."
        action={
          <Link
            href="/projects"
            className="rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-colors hover:border-accent"
          >
            All Projects ({projects.length}) →
          </Link>
        }
      >
        <div className="space-y-8">
          {featuredProjects.map((project) => (
            <FeaturedProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {/* CORE SKILLS */}
      <Section
        id="tech"
        title="Skills"
        subtitle="Languages, ML tooling, and systems technologies."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <h3 className="mb-3 border-b border-border pb-2 font-serif text-base font-bold text-foreground">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="rounded-full border border-border bg-muted px-2.5 py-1 font-mono text-[0.68rem] text-foreground"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* RECENT MILESTONES */}
      <Section
        id="journey"
        title="Recent Milestones"
        action={
          <Link
            href="/journey"
            className="rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-colors hover:border-accent"
          >
            Full Journey →
          </Link>
        }
      >
        <div className="relative ml-3 space-y-6 border-l border-border pl-6">
          {recentTimeline.map((item) => (
            <div key={item.year} className="group relative">
              <div className="absolute top-1.5 left-[-31px] size-3.5 rounded-full border-2 border-accent bg-background transition-transform duration-300 group-hover:scale-125" />
              <span className="font-mono text-xs font-semibold text-accent-strong">
                {item.year}
              </span>
              <h3 className="mt-0.5 font-serif text-lg font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
