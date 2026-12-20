import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { KineticArrow } from "@/components/animations/KineticCTA";
import { RuleDraw } from "@/components/animations/RuleDraw";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { BibtexCopyButton } from "@/components/BibtexCopyButton";
import { GithubIcon, OrcidIcon } from "@/components/icons/BrandIcons";
import { Section } from "@/components/Section";
import { ResearchStructuredData } from "@/components/StructuredData";
import { profile, projects, publications } from "@/lib/content";
import { STAGGER } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Computer Vision & Research Exploration",
  description:
    "Research in Deep Learning, Computer Vision, Self-Supervised Learning & Vision Transformers (DINOv2, SQAFormer, CAE-IF), Zero-Label Anomaly Detection, and peer-reviewed IEEE publications by M. Aktaruzzaman Opu.",
  keywords: [
    "Computer Vision Research",
    "Deep Learning",
    "Self-Supervised Learning",
    "Vision Transformers",
    "DINOv2",
    "CAE-IF",
    "Zero-Label Anomaly Detection",
    "IEEE Publications",
    "SQAFormer",
    "LIVECell",
    "MCDM",
    profile.name,
  ],
  alternates: {
    canonical: "/research",
  },
  openGraph: {
    title: `Research & Publications | ${profile.name}`,
    description:
      "Peer-reviewed IEEE publications, Vision Transformer thesis research, and zero-label anomaly detection.",
    url: "https://maopu.com.bd/research",
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Research & Publications | ${profile.name}`,
    description:
      "Peer-reviewed IEEE publications and Vision Transformer anomaly detection research.",
    creator: "@maopu2001",
  },
};

const researchFocusAreas = [
  {
    title: "Deep Learning & Computer Vision",
    description:
      "Applying deep neural architectures and representation learning to phase-contrast cellular microscopy and biomedical visual quality control.",
    tags: ["PyTorch", "OpenCV", "Biomedical Vision"],
  },
  {
    title: "Self-Supervised Learning & ViTs",
    description:
      "Evaluating frozen self-supervised Vision Transformer backbones (DINOv2, SQAFormer) for robust spatial feature extraction invariant to optical degradations.",
    tags: ["DINOv2", "SQAFormer", "Vision Transformers"],
  },
  {
    title: "Zero-Label Anomaly Detection",
    description:
      "Benchmarking reconstruction vs. multi-scale coreset methods on 5,239 unlabelled LIVECell frames across five optical degradations without manual annotations.",
    tags: ["CAE-IF", "LIVECell Corpus", "DeLong Test"],
  },
  {
    title: "Multi-Criteria Decision Making (MCDM)",
    description:
      "Benchmarking mathematical MCDM frameworks for ranking and prioritizing sustainable energy infrastructure initiatives in the Chittagong Hill Tracts.",
    tags: ["MCDM", "Decision Systems", "IEEE PECCII 2026"],
  },
  {
    title: "Distributed & Database Systems",
    description:
      "Designing high-reliability role-based systems, relational document schemas, and ACID transaction integrity for academic portals.",
    tags: ["MongoDB", "PostgreSQL", "RBAC"],
  },
  {
    title: "Client-Side Typesetting & WASM",
    description:
      "Engineering in-browser WebAssembly XeLaTeX compilation pipelines for high-precision mathematical formulas and multilingual typography.",
    tags: ["WebAssembly", "XeLaTeX", "Exam Studio"],
  },
];

export default function ResearchPage() {
  const thesisProject = projects.find(
    (p) =>
      p.slug === (profile.thesis.projectSlug || "zero-label-microscopy-thesis"),
  );

  return (
    <>
      <Section
        as="h1"
        title="Research & Academic Publications"
        subtitle="Exploring where theoretical computer science, mathematical abstraction, computer vision, and decision systems converge."
        action={
          profile.socialLinks.orcid ? (
            <a
              href={profile.socialLinks.orcid}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-1.5 font-mono text-xs text-accent-strong transition-colors hover:border-accent"
            >
              <OrcidIcon className="size-3.5" />
              <span>
                ORCID:{" "}
                {profile.socialLinks.orcid.replace("https://orcid.org/", "")} ↗
              </span>
            </a>
          ) : undefined
        }
      >
        <div className="space-y-8">
          {/* Peer-Reviewed Publications Section */}
          <div className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Peer-Reviewed Conference Publications
              </h2>
              <RuleDraw />
            </div>
            <div className="space-y-4">
              {publications.map((pub, idx) => (
                <FadeIn key={idx} direction="up" distance={20} delay={idx * 0.08}>
                  <SpotlightCard className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm transition-[border-color] duration-(--duration-hover) ease-out hover:border-accent/50 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-faint">
                    <span className="rounded-full border border-border bg-primary/10 px-3 py-1 font-bold text-accent-strong">
                      {pub.publisher} Conference Proceedings
                    </span>
                    <span>{pub.year}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
                    {pub.title}
                  </h3>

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

                  <p className="text-xs font-medium text-muted-foreground">
                    Published in: <em>{pub.venue}</em>, {pub.location},{" "}
                    {pub.year}
                    {pub.pages ? `, pp. ${pub.pages}` : ""}.
                  </p>

                  {pub.abstract && (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pub.abstract}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs">
                    {pub.ieeeXploreUrl && (
                      <a
                        href={pub.ieeeXploreUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground shadow-sm transition-[scale,background-color] duration-(--duration-press) ease-out hover:bg-primary-hover active:scale-[0.97]"
                      >
                        IEEE Xplore Digital Library ↗
                      </a>
                    )}
                    {pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-foreground transition-[scale,border-color,color] duration-(--duration-press) ease-out hover:border-accent hover:text-accent-strong active:scale-[0.97]"
                      >
                        DOI: {pub.doi} ↗
                      </a>
                    )}
                  </div>

                  {/* One-Click BibTeX Citation Tool */}
                  <div className="border-t border-border/60 pt-2">
                    <BibtexCopyButton publication={pub} />
                  </div>
                  </SpotlightCard>
                </FadeIn>
              ))}
            </div>
          </div>

          {/* Main Thesis Spotlight */}
          <FadeIn direction="none" scale={0.97} delay={0.08}>
            <SpotlightCard className="space-y-4 rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-faint">
              <span className="rounded-full border border-border bg-muted px-3 py-1 font-bold text-accent-strong">
                Undergraduate Research Thesis
              </span>
              <span>{profile.thesis.period}</span>
            </div>

            <h2 className="font-serif text-2xl font-bold text-foreground sm:text-3xl">
              {thesisProject ? (
                <Link
                  href={`/projects/${thesisProject.slug}`}
                  className="transition-colors hover:text-accent-strong"
                >
                  {profile.thesis.title}
                </Link>
              ) : (
                profile.thesis.title
              )}
            </h2>

            <p className="font-mono text-xs font-medium text-accent-strong">
              Supervisor: {profile.thesis.supervisor}
            </p>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {profile.thesis.summary}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {profile.thesis.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-muted px-3 py-0.5 font-mono text-[0.68rem] text-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>

            {thesisProject && (
              <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs">
                <Link
                  href={`/projects/${thesisProject.slug}`}
                  className="kinetic-trigger inline-flex items-center gap-1 font-bold text-accent-strong hover:underline"
                >
                  <span>Read Full Research Case Study</span>
                  <KineticArrow glyph="→" />
                </Link>
                {thesisProject.github && (
                  <a
                    href={thesisProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-[scale,color] duration-(--duration-press) ease-out hover:text-foreground active:scale-[0.97]"
                  >
                    <GithubIcon className="size-3.5" />
                    <span>GitHub Code Repository</span>
                  </a>
                )}
              </div>
            )}
            </SpotlightCard>
          </FadeIn>

          {/* Research Focus Grid: diagonal wave */}
          <div className="space-y-4">
            <div>
              <h2 className="pb-2 font-serif text-xl font-bold text-foreground">
                Research &amp; Theoretical Focus Areas
              </h2>
              <RuleDraw />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {researchFocusAreas.map((area, idx) => (
                <FadeIn
                  key={area.title}
                  direction="none"
                  scale={0.95}
                  delay={(Math.floor(idx / 3) + (idx % 3)) * STAGGER.normal}
                >
                  <SpotlightCard className="h-full space-y-3 rounded-2xl border border-border bg-card p-6 shadow-sm transition-[border-color] duration-(--duration-hover) ease-out hover:border-accent/50">
                    <h3 className="font-serif text-lg font-bold text-foreground">
                      {area.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {area.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {area.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-muted px-3 py-0.5 font-mono text-[0.68rem] text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </SpotlightCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </Section>
      <ResearchStructuredData />
    </>
  );
}
