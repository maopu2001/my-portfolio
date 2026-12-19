"use client";

import {
  useState,
  useMemo,
  useDeferredValue,
  useRef,
  useCallback,
} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Search,
  X,
  SlidersHorizontal,
  RotateCcw,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/BrandIcons";
import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getCdnUrl } from "@/lib/cdn";
import type { Project } from "@/lib/content/types";

const PROJECTS_PER_PAGE = 10;

type ProjectsArchiveProps = {
  initialProjects: Project[];
};

const CATEGORIES: { label: string; value: string }[] = [
  { label: "All Categories", value: "all" },
  { label: "Web Apps", value: "web" },
  { label: "Games", value: "games" },
  { label: "Systems & Software", value: "software" },
  { label: "AI & ML", value: "ai" },
  { label: "Computer Vision", value: "computer-vision" },
  { label: "University", value: "university" },
  { label: "Dev Tools", value: "tool" },
];

function getVisiblePages(
  currentPage: number,
  totalPages: number,
): Array<number | "ellipsis"> {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: Array<number | "ellipsis"> = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("ellipsis");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("ellipsis");
  pages.push(totalPages);

  return pages;
}

function ProjectArchiveCard({ project }: { project: Project }) {
  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:border-accent/50 hover:shadow-md hover:shadow-accent/5 active:scale-[0.995] sm:gap-6 sm:p-6 lg:flex-row lg:items-start">
      {/* Thumbnail */}
      {project.image && (
        <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded-xl border border-border bg-muted lg:h-full lg:w-64">
          <Image
            src={getCdnUrl(project.image)}
            alt={project.title}
            fill
            unoptimized
            sizes="(max-width: 1024px) 100vw, 256px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center justify-between font-mono text-[0.7rem] text-muted-foreground sm:text-xs">
            <span className="font-semibold text-accent-strong">
              {project.categoryLabel}
            </span>
            <div className="flex items-center gap-2">
              <span>{project.year}</span>
              <span>•</span>
              <span className="font-medium text-foreground">
                {project.status}
              </span>
            </div>
          </div>

          <h3 className="font-serif text-lg font-bold text-foreground transition-colors group-hover:text-accent-strong sm:text-xl">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:underline"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {project.description}
          </p>
        </div>

        <div>
          {/* Tech stack */}
          <div className="mt-2 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[0.65rem] text-foreground sm:text-[0.7rem]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 5 && (
              <span className="rounded-full border border-border bg-muted/60 px-2.5 py-0.5 font-mono text-[0.65rem] text-faint sm:text-[0.7rem]">
                +{project.technologies.length - 5}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="mt-3 flex items-center gap-3 font-mono text-xs sm:mt-4 sm:gap-4">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 font-semibold text-accent-strong hover:underline active:scale-95"
            >
              <span>Read Case Study</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground active:scale-95"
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
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground active:scale-95"
              >
                <ExternalLink className="size-3.5" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsArchive({ initialProjects }: ProjectsArchiveProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const archiveTopRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Defer search value to prevent UI blocking during fast typing
  const deferredSearchQuery = useDeferredValue(searchQuery);

  // Compute item count per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: initialProjects.length };
    CATEGORIES.forEach((cat) => {
      if (cat.value === "all") return;
      counts[cat.value] = initialProjects.filter((p) => {
        if (cat.value === "ai") {
          return p.category === "ai" || p.category === "computer-vision";
        }
        return p.category === cat.value;
      }).length;
    });
    return counts;
  }, [initialProjects]);

  const filteredProjects = useMemo(() => {
    return initialProjects
      .filter((project) => {
        const categoryMatch =
          selectedCategory === "all" ||
          project.category === selectedCategory ||
          (selectedCategory === "ai" &&
            (project.category === "ai" ||
              project.category === "computer-vision"));

        const query = deferredSearchQuery.toLowerCase().trim();
        const searchMatch =
          !query ||
          project.title.toLowerCase().includes(query) ||
          project.tagline.toLowerCase().includes(query) ||
          project.description.toLowerCase().includes(query) ||
          project.technologies.some((t) => t.toLowerCase().includes(query));

        return categoryMatch && searchMatch;
      })
      .sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          a.displayOrder - b.displayOrder,
      );
  }, [initialProjects, selectedCategory, deferredSearchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE),
  );
  const rawPage = Number(searchParams.get("page") ?? "1");
  const currentPage =
    Number.isFinite(rawPage) && rawPage >= 1
      ? Math.min(Math.floor(rawPage), totalPages)
      : 1;

  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const paginatedProjects = filteredProjects.slice(
    startIndex,
    startIndex + PROJECTS_PER_PAGE,
  );
  const featuredOnPage = paginatedProjects.filter((p) => p.featured);
  const otherOnPage = paginatedProjects.filter((p) => !p.featured);

  const buildPageHref = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams.toString());
      if (page <= 1) {
        params.delete("page");
      } else {
        params.set("page", String(page));
      }
      const qs = params.toString();
      return qs ? `${pathname}?${qs}` : pathname;
    },
    [pathname, searchParams],
  );

  const resetPageQuery = useCallback(() => {
    if (searchParams.has("page")) {
      router.replace(buildPageHref(1), { scroll: false });
    }
  }, [buildPageHref, router, searchParams]);

  const goToPage = useCallback(
    (page: number) => {
      const clamped = Math.max(1, Math.min(page, totalPages));
      router.push(buildPageHref(clamped), { scroll: false });
      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      archiveTopRef.current?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    },
    [buildPageHref, router, totalPages],
  );

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    resetPageQuery();
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    resetPageQuery();
  };

  const handleResetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    resetPageQuery();
  };

  const hasActiveFilter =
    selectedCategory !== "all" || searchQuery.trim().length > 0;
  const activeCategory =
    CATEGORIES.find((c) => c.value === selectedCategory) ?? CATEGORIES[0];
  const activeCategoryDisplay = `${activeCategory.label} (${categoryCounts[activeCategory.value] ?? 0})`;

  const rangeStart = filteredProjects.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(
    startIndex + PROJECTS_PER_PAGE,
    filteredProjects.length,
  );
  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <div ref={archiveTopRef} className="scroll-mt-24 space-y-6 sm:space-y-8">
      {/* SEARCH + FILTER + RESET BAR */}
      <div className="flex flex-col gap-2.5 border-b border-border pb-6 sm:flex-row sm:items-center sm:pb-8">
        {/* Search Input */}
        <div className="relative flex min-w-0 flex-1 items-center">
          <Search className="pointer-events-none absolute left-4 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search projects & research systems (e.g. PyTorch, DINOv2, Next.js, WASM)..."
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            aria-label="Search projects by title, description or technology"
            className="h-10 w-full rounded-full border border-border bg-card px-11 text-xs text-foreground shadow-sm transition-all duration-200 outline-none placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 sm:h-11 sm:text-sm"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange("")}
              aria-label="Clear search"
              className="absolute right-3 flex size-6 cursor-pointer items-center justify-center rounded-full bg-muted text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        {/* Category Select + Reset Button */}
        <div className="flex shrink-0 items-center gap-2">
          <Select
            value={selectedCategory}
            onValueChange={(value) => handleCategoryChange(value ?? "all")}
          >
            <SelectTrigger
              aria-label="Filter projects by category"
              className="min-w-0 flex-1 cursor-pointer rounded-full border-border bg-card px-4 font-mono text-xs text-foreground shadow-sm hover:border-accent focus-visible:border-accent focus-visible:ring-accent/20 data-[size=default]:h-10 sm:w-58 sm:flex-none sm:data-[size=default]:h-11"
            >
              <SlidersHorizontal className="size-3.5 shrink-0 text-accent-strong" />
              <SelectValue>{activeCategoryDisplay}</SelectValue>
            </SelectTrigger>
            <SelectContent
              side="bottom"
              sideOffset={6}
              align="start"
              alignItemWithTrigger={false}
              className="rounded-xl p-1 font-mono text-xs"
            >
              {CATEGORIES.map((cat) => (
                <SelectItem
                  key={cat.value}
                  value={cat.value}
                  className="h-8 cursor-pointer rounded-lg pl-2.5 text-xs"
                >
                  {cat.label} ({categoryCounts[cat.value] ?? 0})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            variant="outline"
            disabled={!hasActiveFilter}
            onClick={handleResetFilters}
            aria-label="Reset search and category filter"
            className="size-10 shrink-0 cursor-pointer rounded-full border-border bg-card px-4 font-mono text-xs text-foreground shadow-sm hover:border-accent hover:text-accent-strong disabled:cursor-not-allowed disabled:opacity-45 sm:size-11"
          >
            <RotateCcw className="size-3.5" />
          </Button>
        </div>
      </div>

      {/* RESULTS SUMMARY */}
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[0.72rem] text-muted-foreground sm:text-xs">
        <span role="status">
          Showing{" "}
          <strong className="text-foreground">
            {filteredProjects.length === 0 ? "0" : `${rangeStart}–${rangeEnd}`}
          </strong>{" "}
          of {filteredProjects.length} projects
          {totalPages > 1 ? ` • Page ${currentPage} of ${totalPages}` : ""}
        </span>
      </div>

      {/* PROJECT LIST */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border py-14 text-center">
          <p className="text-sm font-medium text-foreground">
            No projects matched your criteria.
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Try adjusting keywords or selecting &ldquo;All Categories&rdquo;.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex cursor-pointer items-center rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-all hover:bg-primary-hover active:scale-95"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-8 sm:space-y-10">
          {featuredOnPage.length > 0 && (
            <section
              aria-labelledby="featured-projects-heading"
              className="space-y-4 sm:space-y-6"
            >
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h2
                  id="featured-projects-heading"
                  className="font-serif text-xl font-bold text-foreground sm:text-2xl"
                >
                  Featured Projects
                </h2>
                <span className="font-mono text-xs font-semibold text-accent-strong">
                  {featuredOnPage.length} highlighted
                </span>
              </div>
              <div className="grid gap-4 sm:gap-6">
                {featuredOnPage.map((project) => (
                  <ProjectArchiveCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          )}

          {otherOnPage.length > 0 && (
            <section
              aria-labelledby="other-projects-heading"
              className="space-y-4 sm:space-y-6"
            >
              <div className="flex items-center justify-between border-b border-border pb-2">
                <h2
                  id="other-projects-heading"
                  className="font-serif text-xl font-bold text-foreground sm:text-2xl"
                >
                  More Projects
                </h2>
                <span className="font-mono text-xs text-muted-foreground">
                  {otherOnPage.length} on this page
                </span>
              </div>
              <div className="grid gap-4 sm:gap-6">
                {otherOnPage.map((project) => (
                  <ProjectArchiveCard key={project.slug} project={project} />
                ))}
              </div>
            </section>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <Pagination className="pt-2">
              <PaginationContent className="gap-1.5 font-mono text-xs">
                <PaginationItem>
                  <PaginationPrevious
                    href={
                      currentPage > 1
                        ? buildPageHref(currentPage - 1)
                        : undefined
                    }
                    aria-disabled={currentPage <= 1}
                    tabIndex={currentPage <= 1 ? -1 : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) goToPage(currentPage - 1);
                    }}
                    className={
                      currentPage <= 1
                        ? "pointer-events-none opacity-40"
                        : "cursor-pointer rounded-full border border-border bg-card hover:border-accent hover:text-accent-strong"
                    }
                  />
                </PaginationItem>

                {visiblePages.map((entry, idx) =>
                  entry === "ellipsis" ? (
                    <PaginationItem key={`ellipsis-${idx}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={entry}>
                      <PaginationLink
                        href={buildPageHref(entry)}
                        isActive={entry === currentPage}
                        onClick={(e) => {
                          e.preventDefault();
                          if (entry !== currentPage) goToPage(entry);
                        }}
                        className={
                          entry === currentPage
                            ? "cursor-pointer rounded-full border-primary bg-primary font-semibold text-primary-foreground shadow-sm shadow-accent/25 hover:bg-primary-hover hover:text-primary-foreground"
                            : "cursor-pointer rounded-full border border-border bg-card hover:border-accent hover:text-accent-strong"
                        }
                      >
                        {entry}
                      </PaginationLink>
                    </PaginationItem>
                  ),
                )}

                <PaginationItem>
                  <PaginationNext
                    href={
                      currentPage < totalPages
                        ? buildPageHref(currentPage + 1)
                        : undefined
                    }
                    aria-disabled={currentPage >= totalPages}
                    tabIndex={currentPage >= totalPages ? -1 : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages) goToPage(currentPage + 1);
                    }}
                    className={
                      currentPage >= totalPages
                        ? "pointer-events-none opacity-40"
                        : "cursor-pointer rounded-full border border-border bg-card hover:border-accent hover:text-accent-strong"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>
      )}
    </div>
  );
}
