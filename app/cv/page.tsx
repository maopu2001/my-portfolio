import type { Metadata } from "next";
import { existsSync } from "fs";
import path from "path";
import Link from "next/link";
import { Download, Mail } from "lucide-react";
import { KineticCTA } from "@/components/animations/KineticCTA";
import { MaskReveal } from "@/components/animations/MaskReveal";
import { RuleDraw } from "@/components/animations/RuleDraw";
import {
  GithubIcon,
  LinkedinIcon,
  OrcidIcon,
} from "@/components/icons/BrandIcons";
import { getCdnUrl } from "@/lib/cdn";
import { Section } from "@/components/Section";
import {
  achievements,
  profile,
  projects,
  publications,
  skillGroups,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Curriculum Vitae (CV)",
  description:
    "Curriculum Vitae of M. Aktaruzzaman Opu — B.Sc. (Engg.) in CSE (Rank 1st, CGPA 3.96/4.00), IEEE publication, teaching experience, computer vision researcher, and aspiring university Lecturer.",
  alternates: {
    canonical: "/cv",
  },
  openGraph: {
    title: `Curriculum Vitae (CV) | ${profile.name}`,
    description:
      "Academic CV (Rank 1st, CGPA 3.96/4.00), IEEE publication, teaching experience, Computer Vision thesis, and technical systems.",
    url: "https://maopu.com.bd/cv",
  },
};

export default function CVPage() {
  const featuredWork = projects.filter((p) => p.featured);
  const pdfExists =
    existsSync(path.join(process.cwd(), "public", "CV.pdf")) ||
    existsSync(path.join(process.cwd(), "public", "cv.pdf"));

  return (
    <>
      <Section
        title="Curriculum Vitae"
        subtitle="A summary resume highlighting academic excellence (Rank 1st, CGPA 3.96/4.00), IEEE publication, teaching experience, competitive programming, and technical systems."
        action={
          pdfExists ? (
            <KineticCTA>
              <a
                href={getCdnUrl(profile.cvUrl)}
                download="CV_M_Aktaruzzaman_Opu.pdf"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-3.5 py-2 font-mono text-xs font-semibold text-primary-foreground shadow-md shadow-accent/20 transition-[scale,background-color] duration-(--duration-press) ease-out hover:bg-primary-hover active:scale-[0.97]"
              >
                <Download className="size-4" />
                Download CV
              </a>
            </KineticCTA>
          ) : undefined
        }
      >
        <div className="space-y-10 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10">
          {/* HEADER */}
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div>
                <h1 className="font-serif text-3xl font-bold text-foreground sm:text-4xl">
                  <MaskReveal trigger="mount">{profile.name}</MaskReveal>
                </h1>
              <p className="mt-1 font-mono text-sm font-semibold text-accent-strong">
                {profile.education.degree} (RMSTU)
              </p>
              <p className="mt-2 max-w-xl text-xs text-muted-foreground">
                {profile.intro} {profile.subIntro}
              </p>
            </div>
            <div className="shrink-0 space-y-1.5 font-mono text-xs text-muted-foreground sm:text-right">
              <p className="font-semibold text-foreground">
                {profile.education.location}
              </p>
              <p className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="size-3 text-accent-strong" />
                <a
                  href={profile.socialLinks.email}
                  className="text-accent-strong hover:underline"
                >
                  {profile.socialLinks.rawEmail}
                </a>
              </p>
              <p className="flex items-center gap-1.5 sm:justify-end">
                <GithubIcon className="size-3 text-foreground" />
                <a
                  href={profile.socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  github.com/maopu2001
                </a>
              </p>
              <p className="flex items-center gap-1.5 sm:justify-end">
                <LinkedinIcon className="size-3 text-foreground" />
                <a
                  href={profile.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-foreground hover:underline"
                >
                  linkedin.com/in/maopu
                </a>
              </p>
              {profile.socialLinks.orcid && (
                <p className="flex items-center gap-1.5 sm:justify-end">
                  <OrcidIcon className="size-3 text-foreground" />
                  <a
                    href={profile.socialLinks.orcid}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-foreground hover:underline"
                  >
                    ORCID:{" "}
                    {profile.socialLinks.orcid.replace(
                      "https://orcid.org/",
                      "",
                    )}
                  </a>
                </p>
              )}
            </div>
            </div>
            <RuleDraw />
          </div>

          {/* EDUCATION */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Education
              </h2>
              <RuleDraw />
            </div>
            <div className="space-y-4">
              <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-4">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-sans text-base font-bold text-foreground">
                      {profile.education.degree}
                    </h3>
                    <p className="text-sm font-medium text-accent-strong">
                      {profile.education.department},{" "}
                      {profile.education.institution}
                    </p>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground sm:text-right">
                    <p>{profile.education.period}</p>
                    <p className="font-semibold text-accent-strong">
                      CGPA: {profile.education.cgpa} / {profile.education.scale}
                    </p>
                    <p className="font-semibold text-foreground">
                      Merit Standing: {profile.education.meritStanding}
                    </p>
                  </div>
                </div>
                <ul className="list-inside list-disc space-y-1 pt-1 text-xs text-muted-foreground">
                  {profile.education.academicHighlights.map((hl, i) => (
                    <li key={i}>{hl}</li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-3 font-mono text-xs sm:grid-cols-2">
                {profile.education.secondaryEducation.map((sec, idx) => (
                  <div
                    key={idx}
                    className="space-y-1 rounded-xl border border-border bg-card p-3.5"
                  >
                    <div className="relative flex items-start justify-between">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold text-foreground">
                          {sec.degree}
                        </span>
                        <p className="font-semibold text-foreground">
                          Group: {sec.group}
                        </p>
                      </div>

                      {/* for Desktop */}
                      <span className="hidden font-semibold text-accent-strong lg:block">
                        GPA: {sec.gpa}
                      </span>
                      {/* for Mobile */}
                      <span className="flex flex-col items-end font-semibold text-accent-strong lg:hidden">
                        <span>GPA</span>
                        <span>{sec.gpa}</span>
                      </span>
                    </div>
                    <p className="text-faint">{sec.institution}</p>
                    <p className="text-faint">
                      {sec.board} • {sec.year}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* RESEARCH & UNDERGRADUATE THESIS */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Undergraduate Thesis &amp; Research Interests
              </h2>
              <RuleDraw />
            </div>
            <div className="space-y-3 rounded-xl border border-border bg-card p-5">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                <h3 className="font-sans text-base font-bold text-foreground">
                  {profile.thesis.projectSlug ? (
                    <Link
                      href={`/projects/${profile.thesis.projectSlug}`}
                      className="transition-colors hover:text-accent-strong"
                    >
                      {profile.thesis.title}
                    </Link>
                  ) : (
                    profile.thesis.title
                  )}
                </h3>
                <span className="shrink-0 font-mono text-xs text-faint">
                  {profile.thesis.period}
                </span>
              </div>
              <p className="font-mono text-xs font-medium text-accent-strong">
                Supervisor: {profile.thesis.supervisor}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {profile.thesis.summary}
              </p>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {profile.thesis.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[0.68rem] text-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-dashed border-border p-4 font-mono text-xs">
              <span className="font-semibold text-foreground">
                Research Interests:
              </span>
              <p className="mt-1 text-muted-foreground">
                {profile.researchInterests.join(" • ")}
              </p>
            </div>
          </section>

          {/* PEER-REVIEWED PUBLICATIONS */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Peer-Reviewed Publications
              </h2>
              <RuleDraw />
            </div>
            <div className="space-y-4">
              {publications.map((pub, idx) => (
                <div
                  key={idx}
                  className="space-y-2.5 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <h3 className="font-sans text-base font-bold text-foreground">
                      {pub.title}
                    </h3>
                    <span className="shrink-0 font-mono text-xs font-semibold text-accent-strong">
                      {pub.publisher} {pub.year}
                    </span>
                  </div>
                  <p className="font-mono text-xs leading-relaxed text-accent-strong">
                    Authors:{" "}
                    {pub.authors
                      .map((author) =>
                        pub.correspondingAuthor &&
                        author === pub.correspondingAuthor
                          ? `${author}*`
                          : author,
                      )
                      .join(", ")}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Published in: <em>{pub.venue}</em>, {pub.location},{" "}
                    {pub.year}
                    {pub.pages ? `, pp. ${pub.pages}` : ""}.
                  </p>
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
                    {pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-muted-foreground hover:text-foreground"
                      >
                        DOI: {pub.doi} ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* TEACHING EXPERIENCE */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Teaching Experience &amp; Curriculum Interests
              </h2>
              <RuleDraw />
            </div>
            <div className="space-y-4">
              {profile.teachingExperience.map((exp, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <div>
                      <h3 className="font-sans text-base font-bold text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-accent-strong">
                        {exp.institution}, {exp.location}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-inside list-disc space-y-1 pt-1 text-xs text-muted-foreground">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                  <div className="pt-2 font-mono text-xs text-faint">
                    <span className="font-semibold text-foreground">
                      Modules Covered:
                    </span>{" "}
                    {exp.topics.join(" • ")}
                  </div>
                </div>
              ))}

              <div className="rounded-xl border border-dashed border-border p-4 font-mono text-xs">
                <span className="font-semibold text-foreground">
                  Teaching Interests:
                </span>
                <p className="mt-1 text-muted-foreground">
                  {profile.teachingInterests.join(" • ")}
                </p>
              </div>
            </div>
          </section>

          {/* AWARDS, SCHOLARSHIPS, CERTIFICATIONS & CONTESTS */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Awards, Certifications &amp; Competitive Programming
              </h2>
              <RuleDraw />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {achievements
                .filter(
                  (item) =>
                    !item.title
                      .toLowerCase()
                      .includes("undergraduate research thesis"),
                )
                .map((item, idx) => (
                  <div
                    key={idx}
                    className="space-y-1.5 rounded-xl border border-border bg-card p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[0.7rem] font-semibold text-accent-strong">
                        {item.category}
                      </span>
                      <span className="text-faint">{item.year}</span>
                    </div>
                    <h3 className="font-sans text-sm font-bold text-foreground">
                      {item.title}
                    </h3>
                    {item.organization && (
                      <p className="font-mono text-[0.72rem] text-faint">
                        {item.organization}
                      </p>
                    )}
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                ))}
            </div>
          </section>

          {/* KEY ENGINEERING PROJECTS */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Research Systems &amp; Selected Projects
              </h2>
              <RuleDraw />
            </div>
            <div className="space-y-4">
              {featuredWork.map((proj) => (
                <div
                  key={proj.slug}
                  className="space-y-1.5 rounded-xl border border-border bg-card p-4 sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                    <h3 className="font-sans text-base font-bold text-foreground">
                      <Link
                        href={`/projects/${proj.slug}`}
                        className="transition-colors hover:text-accent-strong"
                      >
                        {proj.title}
                      </Link>
                      <span className="ml-2 font-mono text-xs font-normal text-faint">
                        ({proj.categoryLabel})
                      </span>
                    </h3>
                    <span className="shrink-0 font-mono text-xs text-faint">
                      {proj.year} • {proj.status}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-accent-strong">
                    Tech: {proj.technologies.slice(0, 6).join(", ")}
                    {proj.technologies.length > 6
                      ? ` +${proj.technologies.length - 6}`
                      : ""}
                  </p>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* TECHNICAL SKILLS & LANGUAGES */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Technical Proficiencies &amp; Languages
              </h2>
              <RuleDraw />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.category}
                  className="space-y-1 rounded-xl border border-border bg-card p-4"
                >
                  <h3 className="font-mono text-xs font-bold tracking-wider text-accent-strong uppercase">
                    {group.category}
                  </h3>
                  <p className="text-xs leading-relaxed text-foreground">
                    {group.skills.map((s) => s.name).join(" • ")}
                  </p>
                </div>
              ))}
              <div className="space-y-1 rounded-xl border border-border bg-card p-4">
                <h3 className="font-mono text-xs font-bold tracking-wider text-accent-strong uppercase">
                  Languages
                </h3>
                <p className="text-xs leading-relaxed text-foreground">
                  {profile.languages
                    .map((lang) => `${lang.name}: ${lang.proficiency}`)
                    .join(" • ")}
                </p>
              </div>
            </div>
          </section>

          {/* ACADEMIC REFERENCES */}
          <section className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Academic References
              </h2>
              <RuleDraw />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {profile.references.map((ref, idx) => (
                <div
                  key={idx}
                  className="space-y-1.5 rounded-xl border border-border bg-card p-5 font-mono text-xs shadow-sm"
                >
                  <h3 className="font-sans text-sm font-bold text-foreground">
                    {ref.name}
                  </h3>
                  <p className="font-medium text-accent-strong">
                    {ref.designation}
                  </p>
                  <p className="text-muted-foreground">{ref.department}</p>
                  <p className="text-muted-foreground">
                    {ref.institution}, {ref.location}
                  </p>
                  <p className="pt-1">
                    Email:{" "}
                    <a
                      href={`mailto:${ref.email}`}
                      className="text-accent-strong hover:underline"
                    >
                      {ref.email}
                    </a>
                  </p>
                  <p className="text-faint">({ref.role})</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </Section>
    </>
  );
}
