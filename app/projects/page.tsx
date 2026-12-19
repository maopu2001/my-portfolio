import { Suspense } from "react";
import type { Metadata } from "next";
import { ProjectsArchive } from "@/components/ProjectsArchive";
import { Section } from "@/components/Section";
import { projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Side Projects & Research Systems",
  description:
    "Research systems alongside independent web and software side projects built by M. Aktaruzzaman Opu to sharpen practical engineering skills and create tools for students and educators.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Side Projects & Research Systems | M. Aktaruzzaman Opu",
    description:
      "Thesis engineering and self-directed web and software side projects built to sharpen practical skills.",
    url: "https://maopu.com.bd/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Section
        title="Side Projects & Research Systems"
        subtitle="My primary focus is university teaching and research; alongside academia, I build web and software applications as side projects to hone practical engineering skills and support students and educators."
      >
        <Suspense fallback={<div className="min-h-96" />}>
          <ProjectsArchive initialProjects={projects} />
        </Suspense>
      </Section>
    </>
  );
}
