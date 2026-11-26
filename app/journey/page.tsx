import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/Section";
import { timeline } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journey — Things I Built Over the Years",
  description:
    "Chronological engineering history of M. Aktaruzzaman Opu from 2022 to 2026, documenting foundational programming, full-stack software development, and computer vision research.",
  alternates: {
    canonical: "/journey",
  },
  openGraph: {
    title: "Engineering Journey & Milestones | M. Aktaruzzaman Opu",
    description:
      "Chronological timeline from competitive programming and campus web platforms to vision transformer thesis research.",
    url: "https://maopu.com.bd/journey",
  },
};

export default function JourneyPage() {
  return (
    <>
      <Section
        title="Engineering & Learning Journey"
        subtitle="A chronological timeline recording how my technical interests developed—from core algorithms and competitive programming to full-stack web applications and computer vision thesis research."
      >
        <div className="relative ml-4 space-y-12 border-l border-border pb-4 pl-8">
          {timeline.map((item) => (
            <div key={item.year} className="group relative">
              {/* Timeline Node Dot */}
              <div className="absolute top-1.5 left-[-41px] size-4 rounded-full border-2 border-accent bg-background transition-transform group-hover:scale-125" />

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

                <p className="font-serif text-sm text-accent-strong">
                  “{item.headline}”
                </p>

                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>

                {/* Associated Projects */}
                <div className="pt-2">
                  <h3 className="mb-2 font-mono text-xs font-semibold tracking-wider text-accent-strong uppercase">
                    Key Work & Projects
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {item.projects.map((p) => (
                      <div
                        key={p.title}
                        className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1 font-mono text-xs text-foreground shadow-sm"
                      >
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
                        <span className="text-[0.68rem] text-faint">
                          ({p.category})
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
