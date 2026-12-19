import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import {
  GithubIcon,
  LinkedinIcon,
  OrcidIcon,
} from "@/components/icons/BrandIcons";
import { Section } from "@/components/Section";
import { achievements, profile } from "@/lib/content";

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
        title="About M. Aktaruzzaman Opu"
        subtitle="B.Sc. (Engg.) in CSE graduate (Rank 1st), Computer Vision researcher, and aspiring university Lecturer building practical tools through side projects."
      >
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main Story Column */}
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground lg:col-span-8">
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
                , graduating with{" "}
                <strong className="text-accent-strong">
                  Rank 1st (out of cohort)
                </strong>{" "}
                and a{" "}
                <strong className="text-accent-strong">3.96 / 4.00 CGPA</strong>
                , as a recipient of the{" "}
                <strong className="text-foreground">
                  2025 UGC Merit Scholarship
                </strong>
                , and as an{" "}
                <strong className="text-foreground">
                  ITEE FE (Level-2) Full Passer
                </strong>
                . Alongside my undergraduate thesis on zero-label microscopy
                anomaly detection and peer-reviewed IEEE research, I have prior
                classroom experience as a guest lecturer in Higher Mathematics.
              </p>
              <p>
                Outside of academia and research, I build web applications,
                platforms, and interactive games as applied{" "}
                <strong className="text-foreground">side projects</strong> to
                keep my practical engineering skills sharp and solve real
                problems for students, educators, and communities—including{" "}
                <Link
                  href="/projects/icbc-conference-management-system"
                  className="font-medium text-accent-strong hover:underline"
                >
                  ICBC 2025 Conference Portal
                </Link>
                ,{" "}
                <Link
                  href="/projects/teach-easy"
                  className="font-medium text-accent-strong hover:underline"
                >
                  Teach Easy
                </Link>
                ,{" "}
                <Link
                  href="/projects/shimana"
                  className="font-medium text-accent-strong hover:underline"
                >
                  Shimana (সীমানা)
                </Link>
                ,{" "}
                <Link
                  href="/projects/spele"
                  className="font-medium text-accent-strong hover:underline"
                >
                  Spele
                </Link>
                ,{" "}
                <Link
                  href="/projects/cgpa-buddy"
                  className="font-medium text-accent-strong hover:underline"
                >
                  CGPA Buddy
                </Link>
                , and{" "}
                <Link
                  href="/projects/question-vault-rmstu"
                  className="font-medium text-accent-strong hover:underline"
                >
                  Question Vault RMSTU
                </Link>
                .
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                Academic Career &amp; Teaching Vision
              </h2>
              <p className="font-serif text-lg text-accent-strong">
                “{profile.longTermGoal}”
              </p>
              <p>
                My immediate goal is to serve as a{" "}
                <strong className="text-foreground">
                  University Lecturer in Computer Science &amp; Engineering
                </strong>
                , helping students build clear mental models and strong
                mathematical intuition across core CS subjects. Teaching topics
                such as algorithms, programming, databases, operating systems,
                and machine learning is where I want to anchor my career.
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
                  Core Undergraduate Courses Ready to Teach:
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

            <div className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
              <h2 className="border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                Academic &amp; Technical Focus
              </h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-accent-strong">
                    01.
                  </span>
                  <span>
                    <strong className="text-foreground">
                      University Teaching &amp; Mentorship:
                    </strong>{" "}
                    Explaining foundational CS and mathematical concepts clearly
                    through classroom instruction, structured problem sheets,
                    and student mentorship.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-accent-strong">
                    02.
                  </span>
                  <span>
                    <strong className="text-foreground">
                      Computer Vision &amp; ML Research:
                    </strong>{" "}
                    Exploring self-supervised learning, vision transformers
                    (DINOv2, SQAFormer), CAE-IF, zero-label anomaly detection,
                    and multi-criteria decision systems.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-accent-strong">
                    03.
                  </span>
                  <span>
                    <strong className="text-foreground">
                      Computer Science Foundations:
                    </strong>{" "}
                    Algorithms and data structures, distributed and database
                    systems, operating systems, and network communication.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-mono font-bold text-accent-strong">
                    04.
                  </span>
                  <span>
                    <strong className="text-foreground">
                      Side Projects &amp; Applied Systems:
                    </strong>{" "}
                    Building web and software applications as side projects to
                    hone practical engineering skills and create helpful tools
                    for students and educators.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Quick Info Sidebar */}
          <div className="space-y-6 lg:col-span-4">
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
            <div
              key={idx}
              className="space-y-2.5 rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:border-accent/50"
            >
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
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
