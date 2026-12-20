"use client";

import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { KineticArrow } from "@/components/animations/KineticCTA";
import { SpotlightCard } from "@/components/animations/SpotlightCard";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { getCdnUrl } from "@/lib/cdn";
import type { Project } from "@/lib/content/types";

type FeaturedProjectCardProps = {
  project: Project;
  index?: number;
};

export function FeaturedProjectCard({
  project,
  index = 0,
}: FeaturedProjectCardProps) {
  const isEven = index % 2 === 0;

  return (
    <FadeIn
      direction={isEven ? "right" : "left"}
      distance={56}
      viewport={{ once: true, margin: "0px 0px -100px 0px" }}
    >
      <SpotlightCard className="group rounded-2xl border border-border bg-card p-4 transition-[translate,border-color,box-shadow] duration-(--duration-hover) ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 sm:p-8">
        <article className="grid items-start gap-4 sm:gap-8 lg:grid-cols-12">
          {/* Project Thumbnail */}
          <div className="relative aspect-video size-full overflow-hidden rounded-xl border border-border bg-muted lg:col-span-5">
            {project.image ? (
              <Image
                src={getCdnUrl(project.image)}
                alt={project.title}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-(--duration-reveal) ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex size-full items-center justify-center font-mono text-xs text-faint">
                No Preview
              </div>
            )}
          </div>

          {/* Project Details */}
          <div className="flex h-full flex-col justify-between gap-3 sm:gap-4 lg:col-span-7">
          <div>
            <div className="mb-1 flex items-center justify-between font-mono text-[0.7rem] text-faint sm:mb-2 sm:text-xs">
              <span>{project.year}</span>
              <span className="font-semibold text-accent-strong">
                {project.status}
              </span>
            </div>

            <h3 className="font-serif text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent-strong sm:text-3xl">
              <Link href={`/projects/${project.slug}`}>{project.title}</Link>
            </h3>

            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:mt-2 sm:text-sm">
              {project.tagline}
            </p>
          </div>

          <div>
            {/* Tech Stack Pills */}
            <div className="my-2 flex flex-wrap gap-1 sm:my-3 sm:gap-1.5">
              {project.technologies.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[0.65rem] text-foreground sm:px-3 sm:py-1 sm:text-[0.7rem]"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 5 && (
                <span className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-mono text-[0.65rem] text-faint sm:px-3 sm:py-1 sm:text-[0.7rem]">
                  +{project.technologies.length - 5}
                </span>
              )}
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs sm:gap-4 sm:pt-2">
              <Link
                href={`/projects/${project.slug}`}
                className="kinetic-trigger inline-flex items-center gap-1 font-semibold text-accent-strong transition-transform duration-(--duration-press) ease-out hover:underline active:scale-[0.97]"
              >
                <span>Read Case Study</span>
                <KineticArrow glyph="→" />
              </Link>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-muted-foreground transition-[scale,color] duration-(--duration-press) ease-out hover:text-foreground active:scale-[0.97]"
                >
                  <GithubIcon className="size-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="kinetic-trigger inline-flex items-center gap-1 text-muted-foreground transition-[scale,color] duration-(--duration-press) ease-out hover:text-foreground active:scale-[0.97]"
                >
                  <span>Live Demo</span>
                  <KineticArrow glyph="↗" diagonal />
                </a>
              )}
            </div>
          </div>
        </div>
      </article>
      </SpotlightCard>
    </FadeIn>
  );
}
