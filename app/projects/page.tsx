import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsArchive } from "@/components/ProjectsArchive";
import { Section } from "@/components/Section";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects & Research Systems",
  description:
    "Research systems and independent web and software projects built by M. Aktaruzzaman Opu.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Research Systems | M. Aktaruzzaman Opu",
    description:
      "Research systems and independent web and software projects.",
    url: "https://maopu.com.bd/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Section
        as="h1"
        title="Projects & Research Systems"
        subtitle="Research engineering alongside independent software and web applications."
      >
        <Suspense fallback={<div className="min-h-96" />}>
          <ProjectsArchive initialProjects={projects} />
        </Suspense>
      </Section>
    </>
  );
}
