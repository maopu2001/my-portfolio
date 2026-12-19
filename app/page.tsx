import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { Marquee } from "@/components/animations/Marquee";
import { FeaturedProjectCard } from "@/components/FeaturedProjectCard";
import { Hero } from "@/components/Hero";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { Section } from "@/components/Section";
import {
  experiments,
  profile,
  projects,
  publications,
  skillGroups,
  timeline,
} from "@/lib/content";

export const metadata: Metadata = {
  title: `${profile.name} — Aspiring CSE Lecturer & Computer Vision Researcher`,
  description: `${profile.name} — B.Sc. (Engg.) in CSE (Rank 1st, CGPA 3.96/4.00) from RMSTU, IEEE PECCII 2026 author, Computer Vision researcher, and aspiring university Lecturer. Web and software projects built as skill-honing side projects.`,
  alternates: {
    canonical: "/",
  },
};

const academicMarqueeItems = [
  "Rank 1st · CGPA 3.96/4.00",
  "IEEE PECCII 2026 Author",
  "UGC Merit Scholar 2025",
  "ITEE FE Level-2 Passer",
  "Guest Lecturer in Higher Mathematics",
  "2× ICPC Regional Finalist",
  "2× NUMO Top 10 Finalist",
  "DINOv2 & SQAFormer",
  "C/C++ · Python · Java",
  "Algorithms & DBMS",
  "Software Engineering",
  "Machine Learning",
];

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured);
  const featuredExperiments = experiments.slice(0, 3);
  const recentTimeline = timeline.slice(0, 3);

  /* Skill evidence can come from projects OR experiments — experiments have no
     detail pages, so they deep-link to their anchor on /experiments instead. */
  const resolveUsedIn = (slug: string) => {
    const project = projects.find((p) => p.slug === slug);
    if (project) {
      return { href: `/projects/${project.slug}`, label: project.title };
    }
    const experiment = experiments.find((e) => e.slug === slug);
    if (experiment) {
      return {
        href: `/experiments#${experiment.slug}`,
        label: experiment.title,
      };
    }
    return null;
  };

  return (
    <>
      <Hero />

      {/* ACADEMIC & CORE CS HIGHLIGHTS MARQUEE */}
      <div className="my-8 overflow-hidden rounded-full border border-border bg-card/80 p-3 shadow-sm backdrop-blur-md">
        <Marquee speed={100} className="rounded-full">
          {academicMarqueeItems.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 font-mono text-xs text-foreground"
            >
              <span className="size-1.5 rounded-full bg-primary" />
              <span>{item}</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ACADEMIC PROFILE, RESEARCH & TEACHING READINESS */}
      <Section
        id="academia"
        title="Academic Profile, Research & Teaching"
        subtitle="Core academic credentials, peer-reviewed research, and teaching readiness for a CSE Lecturer role."
        action={
          <Link
            href="/research"
            className="rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-colors hover:border-accent"
          >
            Full Research Page →
          </Link>
        }
      >
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Education & Honors */}
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-serif text-lg font-bold text-foreground">
                  Education &amp; Academic Honors
                </h3>
                <span className="font-mono text-xs font-semibold text-accent-strong">
                  CGPA {profile.education.cgpa} / {profile.education.scale}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-foreground">
                  {profile.education.degree}
                </p>
                <p className="text-xs text-muted-foreground">
                  {profile.education.institution} ({profile.education.period})
                </p>
                <p className="font-mono text-xs font-semibold text-accent-strong">
                  {profile.education.meritStanding}
                </p>
              </div>
              <ul className="list-inside list-disc space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                {profile.education.academicHighlights.map((hl) => (
                  <li key={hl}>{hl}</li>
                ))}
                <li>UGC Merit Scholarship 2025 (University Grants Commission)</li>
                <li>
                  ITEE FE Exam Full Passer (Level-2) — BD-ITEC / IPA Japan
                </li>
                <li>
                  2× ICPC Asia Dhaka Regional Finalist (2024, 2025) &amp; 2× NUMO
                  Top 10 Finalist
                </li>
              </ul>
            </div>

            {/* Teaching Experience & Course Readiness */}
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h3 className="font-serif text-lg font-bold text-foreground">
                  Teaching Experience &amp; Courses
                </h3>
                <Link
                  href="/cv"
                  className="font-mono text-xs text-accent-strong hover:underline"
                >
                  Curriculum Vitae ↗
                </Link>
              </div>
              {profile.teachingExperience.map((exp) => (
                <div key={exp.role} className="space-y-1.5">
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
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {exp.responsibilities[0]}
                  </p>
                </div>
              ))}
              <div className="border-t border-border pt-3">
                <p className="mb-2 font-mono text-[0.7rem] font-semibold tracking-wider text-faint uppercase">
                  Undergraduate CSE Courses Ready to Teach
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
                      {pub.publisher} {pub.year} Publication
                    </span>
                    <span className="text-faint">{pub.location}</span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-foreground sm:text-lg">
                    {pub.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {pub.venue}
                    {pub.pages ? `, pp. ${pub.pages}` : ""}. Corresponding
                    author: {pub.correspondingAuthor}.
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
                  {profile.thesis.summary}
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
                  All Research Focus Areas →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ACADEMIC DIRECTION & VISION */}
      <Section id="about" title="Academic Direction & Vision">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
          <blockquote className="mb-6 border-l-2 border-accent pl-4 font-serif text-xl text-foreground sm:text-2xl">
            “{profile.statement}”
          </blockquote>

          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              My primary career focus is university teaching and computer
              science research—pursuing a{" "}
              <strong className="text-foreground">CSE Lecturer</strong>{" "}
              position now and working toward becoming a{" "}
              <strong className="text-foreground">university professor</strong>.
              My academic work centers on computer vision, self-supervised
              vision transformers (DINOv2, SQAFormer), zero-label anomaly
              detection, and multi-criteria decision systems.
            </p>
            <p>
              Alongside teaching and research, I build web applications,
              platforms, and interactive games—such as{" "}
              <strong>ICBC 2025</strong>, <strong>Teach Easy</strong>,{" "}
              <strong>Shimana</strong>, <strong>Spele</strong>,{" "}
              <strong>CGPA Buddy</strong>, and{" "}
              <strong>Question Vault RMSTU</strong>—as applied{" "}
              <strong className="text-foreground">side projects</strong> to keep
              my practical engineering skills sharp and create useful tools for
              students, educators, and communities.
            </p>
            <p className="border-t border-border pt-4 font-serif text-faint">
              Career objective: {profile.longTermGoal}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="rounded-full border border-border bg-muted px-5 py-2 font-mono text-xs text-foreground transition-colors hover:border-accent hover:text-accent-strong"
            >
              Read Full About &amp; Teaching Page →
            </Link>
            <a
              href={profile.socialLinks.email}
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2 font-mono text-xs text-muted-foreground transition-colors hover:text-accent-strong active:scale-95"
            >
              <Mail className="size-3.5" />
              <span>Get in Touch ({profile.socialLinks.rawEmail})</span>
            </a>
          </div>
        </div>
      </Section>

      {/* RESEARCH SYSTEMS & SIDE PROJECTS SECTION */}
      <Section
        id="projects"
        title="Research Systems & Side Projects"
        subtitle="Thesis engineering alongside independent web and software side projects built to sharpen practical skills and support students and educators."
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

      {/* CS FOUNDATIONS & APPLIED SKILLS */}
      <Section
        id="tech"
        title="CS Foundations & Applied Skills"
        subtitle="Core languages, machine learning tools, and systems technologies applied across research and side projects."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <h3 className="mb-4 border-b border-border pb-2 font-serif text-lg font-bold text-foreground">
                {group.category}
              </h3>
              <ul className="space-y-3.5 text-sm">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="flex flex-col gap-0.5">
                    <span className="font-medium text-foreground">
                      {skill.name}
                    </span>
                    {skill.usedInSlugs.length > 0 && (
                      <span className="font-mono text-[0.72rem] text-faint">
                        Used in:{" "}
                        {skill.usedInSlugs
                          .map(resolveUsedIn)
                          .filter(
                            (ref): ref is NonNullable<typeof ref> =>
                              ref !== null,
                          )
                          .map((ref, idx) => (
                            <span key={ref.href}>
                              {idx > 0 ? ", " : ""}
                              <Link
                                href={ref.href}
                                className="text-faint hover:text-accent-strong hover:underline"
                              >
                                {ref.label}
                              </Link>
                            </span>
                          ))}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* EXPERIMENTS & CS EXPLORATIONS */}
      <Section
        id="experiments"
        title="Experiments & CS Explorations"
        subtitle="Focused technical explorations, OS scheduling simulations, and algorithmic practice that reinforce core computer science concepts."
        action={
          <Link
            href="/experiments"
            className="rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-colors hover:border-accent"
          >
            All Experiments ({experiments.length}) →
          </Link>
        }
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredExperiments.map((exp) => (
            <div
              key={exp.slug}
              className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <div>
                <div className="mb-2 flex items-center justify-between font-mono text-[0.72rem] text-faint">
                  <span className="font-semibold text-accent-strong">
                    {exp.category}
                  </span>
                  <span>{exp.year}</span>
                </div>
                <h3 className="mb-2 font-serif text-base font-bold text-foreground">
                  {exp.title}
                </h3>
                <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
                  {exp.summary}
                </p>
              </div>

              <div>
                <div className="mb-3 flex flex-wrap gap-1">
                  {exp.technology.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[0.68rem] text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {exp.github && (
                  <a
                    href={exp.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-strong transition-transform hover:underline active:scale-95"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>View Code</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ACADEMIC & TECHNICAL JOURNEY TIMELINE PREVIEW */}
      <Section
        id="journey"
        title="Academic & Technical Journey"
        subtitle="Chronological progression from algorithms and teaching to peer-reviewed research and side projects."
        action={
          <Link
            href="/journey"
            className="rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-colors hover:border-accent"
          >
            Full Journey →
          </Link>
        }
      >
        <div className="relative ml-3 space-y-8 border-l border-border pl-6">
          {recentTimeline.map((item) => (
            <div key={item.year} className="group relative">
              <div className="absolute top-1.5 left-[-31px] size-3.5 rounded-full border-2 border-accent bg-background transition-transform duration-300 group-hover:scale-125" />
              <span className="font-mono text-xs font-semibold text-accent-strong">
                {item.year}
              </span>
              <h3 className="mt-0.5 font-serif text-lg font-bold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 max-w-xl text-xs text-muted-foreground">
                {item.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.projects.map((p) => (
                  <span
                    key={p.title}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-muted px-3 py-1 font-mono text-[0.72rem] text-foreground"
                  >
                    <span className="text-accent-strong">#</span>
                    {p.slug ? (
                      <Link
                        href={`/projects/${p.slug}`}
                        className="hover:underline"
                      >
                        {p.title}
                      </Link>
                    ) : (
                      p.title
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
