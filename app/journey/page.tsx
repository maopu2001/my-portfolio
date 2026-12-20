import type { Metadata } from "next";
import Link from "next/link";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/animations/StaggerContainer";
import {
  TimelineEntry,
  TimelineSpine,
} from "@/components/animations/TimelineSpine";
import { Section } from "@/components/Section";
import { timeline } from "@/lib/content";
import { STAGGER } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Academic & Engineering Journey",
  description:
    "Chronological academic and technical history of M. Aktaruzzaman Opu from 2022 to 2026, documenting competitive programming, college teaching, IEEE research, computer vision thesis, and side projects.",
  alternates: {
    canonical: "/journey",
  },
  openGraph: {
    title: "Academic & Engineering Journey | M. Aktaruzzaman Opu",
    description:
      "Chronological timeline from competitive programming and teaching to IEEE research, vision transformer thesis, and side projects.",
    url: "https://maopu.com.bd/journey",
  },
};

export default function JourneyPage() {
  return (
    <>
      <Section
        as="h1"
        title="Academic & Engineering Journey"
        subtitle="A chronological record of academic milestones, teaching experience, competitive programming, research, and side projects (2022–2026)."
      >
        <TimelineSpine className="ml-4 space-y-12 pb-4 pl-8">
          {timeline.map((item) => (
            <TimelineEntry
              key={item.year}
              dotClassName="-left-[39.5px] size-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="text-sm font-bold text-accent-strong">
                    {item.year}
                  </span>
                  <span className="text-faint">•</span>
                  <span className="font-medium text-muted-foreground">
                    {item.focus}
                  </span>
                </div>

                <h2 className="font-serif text-2xl font-bold text-foreground">
                  {item.title}
                </h2>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                {/* Associated Projects: cascading tag chips */}
                <div className="pt-2">
                  <StaggerContainer
                    staggerDelay={STAGGER.pill}
                    initialDelay={0.08}
                    className="flex flex-wrap gap-2"
                  >
                    {item.projects.map((p) => (
                      <StaggerItem
                        key={p.title}
                        offsetY={6}
                        scale={0.92}
                        duration={0.28}
                      >
                        <div className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1 font-mono text-xs text-foreground shadow-sm">
                          <span className="font-bold text-accent-strong">#</span>
                          {p.slug ? (
                            <Link
                              href={`/projects/${p.slug}`}
                              className="font-medium hover:text-accent-strong hover:underline"
                            >
                              {p.title}
                            </Link>
                          ) : (
                            <span>{p.title}</span>
                          )}
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>
              </div>
            </TimelineEntry>
          ))}
        </TimelineSpine>
      </Section>
    </>
  );
}
