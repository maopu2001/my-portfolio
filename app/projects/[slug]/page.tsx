import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  ListCollapse,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Layers,
  Cpu,
} from "lucide-react";
import { ApertureReveal } from "@/components/animations/ApertureReveal";
import { MaskReveal } from "@/components/animations/MaskReveal";
import {
  ProjectToc,
  ReadingProgressBar,
} from "@/components/animations/ReadingProgress";
import { RuleDraw } from "@/components/animations/RuleDraw";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { ProjectStructuredData } from "@/components/StructuredData";
import { getCdnUrl } from "@/lib/cdn";
import { profile, projects } from "@/lib/content";
import { STAGGER } from "@/lib/motion";

type Props = {
  params: Promise<{ slug: string }>;
};

function resolveAbsoluteUrl(pathOrUrl: string): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const cleanPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `https://maopu.com.bd${cleanPath}`;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const ogImageUrl = project.image
    ? resolveAbsoluteUrl(getCdnUrl(project.image))
    : "https://maopu.com.bd/opengraph-image";

  return {
    title: `${project.title} — Case Study`,
    description: project.description,
    keywords: [
      project.title,
      project.categoryLabel,
      ...project.technologies,
      profile.name,
      "Software Engineering",
    ],
    alternates: {
      canonical: `/projects/${slug}`,
    },
    openGraph: {
      title: `${project.title} | ${profile.name}`,
      description: project.description,
      url: `https://maopu.com.bd/projects/${slug}`,
      siteName: profile.name,
      locale: "en_US",
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${profile.name}`,
      description: project.description,
      images: [ogImageUrl],
      creator: "@maopu2001",
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedProjects = project.relatedProjects
    ? projects.filter((p) => project.relatedProjects?.includes(p.slug))
    : [];

  const tocItems = [
    { id: "problem", label: "The Problem", icon: AlertTriangle },
    { id: "features", label: "What It Does", icon: CheckCircle2 },
    ...(project.architecture
      ? [{ id: "architecture", label: "Architecture", icon: Cpu }]
      : []),
    ...(project.challenges && project.challenges.length > 0
      ? [{ id: "challenges", label: "Technical Challenges", icon: Layers }]
      : []),
    ...(project.lessons && project.lessons.length > 0
      ? [{ id: "lessons", label: "Key Learnings", icon: Sparkles }]
      : []),
  ];

  return (
    <>
      <ReadingProgressBar />
      <article className="space-y-10 pb-8">
        {/* Back Link */}
        <div>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-[scale,color] duration-(--duration-press) ease-out hover:text-accent-strong active:scale-[0.97]"
          >
            <ArrowLeft className="size-3.5 transition-transform duration-(--duration-hover) ease-out group-hover:-translate-x-1" />
            <span>Back to All Projects</span>
          </Link>
        </div>

        {/* HEADER */}
        <header className="space-y-4 pb-8">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="rounded-full border border-border bg-primary/10 px-3 py-1 font-bold text-accent-strong">
              {project.categoryLabel}
            </span>
            <span className="font-medium text-muted-foreground">
              Year {project.year}
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="rounded-full border border-border bg-muted px-2.5 py-0.5 text-[0.7rem] font-semibold text-foreground">
              {project.status}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            <MaskReveal trigger="mount">{project.title}</MaskReveal>
          </h1>

          <p className="font-serif text-lg font-medium text-accent-strong sm:text-xl">
            {project.tagline}
          </p>

          {/* Quick Spec Metrics Grid: staggered scale-settle */}
          <StaggerContainer
            trigger="mount"
            staggerDelay={STAGGER.normal}
            className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4"
          >
            <StaggerItem offsetY={10} scale={0.95}>
              <div className="rounded-xl border border-border bg-card p-3 font-mono">
                <span className="block text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                  Domain
                </span>
                <span className="block truncate text-xs font-semibold text-foreground">
                  {project.categoryLabel}
                </span>
              </div>
            </StaggerItem>
            <StaggerItem offsetY={10} scale={0.95}>
              <div className="rounded-xl border border-border bg-card p-3 font-mono">
                <span className="block text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                  Timeline
                </span>
                <span className="block text-xs font-semibold text-foreground">
                  {project.year}
                </span>
              </div>
            </StaggerItem>
            <StaggerItem offsetY={10} scale={0.95}>
              <div className="rounded-xl border border-border bg-card p-3 font-mono">
                <span className="block text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                  Technologies
                </span>
                <span className="block text-xs font-semibold text-foreground">
                  {project.technologies.length} Stack Tools
                </span>
              </div>
            </StaggerItem>
            <StaggerItem offsetY={10} scale={0.95}>
              <div className="rounded-xl border border-border bg-card p-3 font-mono">
                <span className="block text-[0.65rem] tracking-wider text-muted-foreground uppercase">
                  Status
                </span>
                <span className="block text-xs font-semibold text-accent-strong">
                  {project.status}
                </span>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-3 font-mono text-xs">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 font-semibold text-primary-foreground shadow-md shadow-accent/25 transition-[scale,background-color] duration-(--duration-press) ease-out hover:bg-primary-hover active:scale-[0.97]"
              >
                <span>Live Website / App</span>
                <ExternalLink className="size-3.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-5 py-2.5 text-foreground shadow-sm transition-[scale,border-color,color] duration-(--duration-press) ease-out hover:border-accent hover:text-accent-strong active:scale-[0.97]"
              >
                <GithubIcon className="size-3.5" />
                <span>Source Repository</span>
              </a>
            )}
          </div>
          <RuleDraw className="mt-4" />
        </header>

        {/* PROJECT HERO IMAGE: shutter wipe + subtle parallax */}
        {project.image && (
          <ApertureReveal
            from="bottom"
            trigger="mount"
            delay={0.14}
            className="relative aspect-video w-full rounded-2xl border border-border bg-muted shadow-sm"
          >
            <Image
              src={getCdnUrl(project.image)}
              alt={project.title}
              fill
              priority
              unoptimized
              sizes="(max-width: 1200px) 100vw, 1000px"
              className="object-fill object-top rounded-2xl p-1.5 overflow-hidden"
            />
          </ApertureReveal>
        )}

        {/* CONTENT SECTIONS & SIDEBAR */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          {/* Main Column */}
          <div className="space-y-12 lg:col-span-8">
            {/* Problem */}
            <section id="problem" className="scroll-mt-24 space-y-3">
              <h2 className="flex items-center gap-2 border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                <AlertTriangle className="size-4 text-accent-strong" />
                <span>The Problem</span>
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.problem}
              </p>
            </section>

            {/* Features */}
            <section id="features" className="scroll-mt-24 space-y-3">
              <h2 className="flex items-center gap-2 border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                <CheckCircle2 className="size-4 text-accent-strong" />
                <span>What It Does</span>
              </h2>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 shrink-0 font-mono font-bold text-accent-strong">
                      ✓
                    </span>
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Architecture */}
            {project.architecture && (
              <section id="architecture" className="scroll-mt-24 space-y-3">
                <h2 className="flex items-center gap-2 border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                  <Cpu className="size-4 text-accent-strong" />
                  <span>How It Works & Architecture</span>
                </h2>
                <div className="rounded-2xl border border-border bg-card p-5 font-mono text-xs leading-relaxed text-foreground shadow-sm sm:p-6 sm:text-sm">
                  <p className="whitespace-pre-wrap">{project.architecture}</p>
                </div>
              </section>
            )}

            {/* Challenges */}
            {project.challenges && project.challenges.length > 0 && (
              <section id="challenges" className="scroll-mt-24 space-y-3">
                <h2 className="flex items-center gap-2 border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                  <Layers className="size-4 text-accent-strong" />
                  <span>Technical Challenges</span>
                </h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {project.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 shrink-0 font-mono font-bold text-accent-strong">
                        !
                      </span>
                      <span className="leading-relaxed">{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Lessons */}
            {project.lessons && project.lessons.length > 0 && (
              <section id="lessons" className="scroll-mt-24 space-y-3">
                <h2 className="flex items-center gap-2 border-b border-border pb-2 font-serif text-xl font-bold text-foreground">
                  <Sparkles className="size-4 text-accent-strong" />
                  <span>What I Learned</span>
                </h2>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {project.lessons.map((lesson, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-0.5 shrink-0 font-mono font-bold text-accent-strong">
                        ★
                      </span>
                      <span className="leading-relaxed">{lesson}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
            {/* Quick Table of Contents Jump Links */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <h3 className="mb-3 flex items-center gap-1.5 border-b border-border pb-2 font-serif text-xs font-bold tracking-wider text-foreground uppercase">
                <ListCollapse className="size-3.5 text-accent-strong" />
                <span>On This Page</span>
              </h3>
              <ProjectToc
                items={tocItems.map(({ id, label }) => ({ id, label }))}
              />
            </div>

            {/* Tech Stack */}
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <h3 className="mb-3 border-b border-border pb-2 font-serif text-xs font-bold tracking-wider text-foreground uppercase">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-muted px-3 py-1 font-mono text-xs text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                <h3 className="mb-3 border-b border-border pb-2 font-serif text-xs font-bold tracking-wider text-foreground uppercase">
                  Related Projects
                </h3>
                <ul className="space-y-3">
                  {relatedProjects.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={`/projects/${rel.slug}`}
                        className="group block text-xs"
                      >
                        <span className="block font-bold text-foreground transition-colors group-hover:text-accent-strong">
                          {rel.title}
                        </span>
                        <span className="block font-mono text-[0.7rem] text-muted-foreground">
                          {rel.categoryLabel} • {rel.year}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </article>
      <ProjectStructuredData project={project} />
    </>
  );
}
