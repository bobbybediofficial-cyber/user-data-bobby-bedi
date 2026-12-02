"use client";

import { DataTable } from "@/components/data-catalog/data-table";
import { DatasetPagination } from "@/components/data-catalog/dataset-pagination";
import { ProjectSelector } from "@/components/data-catalog/project-selector";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { accessContact, lockedAccessCopy, promotionMessage } from "@/content/access";
import { getPublicPage, MAX_PUBLIC_PAGES } from "@/lib/data/pagination";
import type { PublicDataset } from "@/types/dataset";
import type { PaidAccessMessaging, ProjectAccent } from "@/types/project";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

export interface ProjectOption {
  id: string;
  slug: string;
  displayName: string;
  accent: ProjectAccent;
}

interface DataCatalogClientProps {
  dataset: PublicDataset;
  project: {
    slug: string;
    displayName: string;
    paidAccess: PaidAccessMessaging;
  };
  projectOptions: readonly ProjectOption[];
}

interface PageState {
  projectSlug: string;
  page: number;
}

export function DataCatalogClient({
  dataset,
  project,
  projectOptions,
}: DataCatalogClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [pageState, setPageState] = useState<PageState>({
    projectSlug: project.slug,
    page: 1,
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const tableHeadingRef = useRef<HTMLHeadingElement>(null);
  const tableScrollRef = useRef<HTMLDivElement>(null);
  const currentPage =
    pageState.projectSlug === project.slug ? pageState.page : 1;
  const pageData = getPublicPage(dataset.records, currentPage);

  useEffect(() => {
    const liveRegion = document.getElementById("dataset-update-status");
    if (liveRegion) {
      liveRegion.textContent = `${project.displayName} selected. ${dataset.recordCount} public records are available.`;
    }
  }, [dataset.recordCount, project.displayName]);

  function selectProject(slug: string) {
    if (slug === project.slug) return;
    setPageState({ projectSlug: slug, page: 1 });
    startTransition(() => {
      router.replace(
        slug === "red-spectrum" ? "/" : `/?project=${encodeURIComponent(slug)}`,
        { scroll: false },
      );
    });
  }

  function selectPage(page: number) {
    if (page > MAX_PUBLIC_PAGES) {
      setDialogOpen(true);
      return;
    }

    setPageState({ projectSlug: project.slug, page });
    requestAnimationFrame(() => {
      tableHeadingRef.current?.focus({ preventScroll: true });
      tableScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  return (
    <>
      <Section className="pt-8 sm:pt-10" tone="canvas">
        <Container size="wide">
          <span
            aria-atomic="true"
            aria-live="polite"
            className="sr-only"
            id="dataset-update-status"
          />

          <h1 className="font-display text-heading-2 font-semibold text-ink-strong">
            Users Data
            <span className="ml-2 text-xl tracking-normal">
              receive first, then pay <span className="text-coral-500">$250</span>
            </span>
          </h1>

          <ProjectSelector
            disabled={isPending}
            onSelect={selectProject}
            options={projectOptions}
            selectedSlug={project.slug}
          />

          <div className="mt-8" id="data-table">
            <h2 className="text-heading-3 font-semibold text-ink-strong">
              {project.displayName}
            </h2>

            <h3 className="sr-only" ref={tableHeadingRef} tabIndex={-1}>
              {project.displayName}, page {pageData.page} of{" "}
              {pageData.totalPages}
            </h3>

            <div
              aria-busy={isPending}
              className={
                isPending
                  ? "opacity-65 transition-opacity"
                  : "transition-opacity"
              }
            >
              <DataTable
                records={pageData.records}
                rowOffset={pageData.startIndex}
                scrollContainerRef={tableScrollRef}
              />
            </div>

            <DatasetPagination
              currentPage={pageData.page}
              onLocked={() => setDialogOpen(true)}
              onPageChange={selectPage}
              totalPages={pageData.totalPages}
            />
          </div>

          <Card className="mt-12 overflow-hidden p-0 sm:p-0" tone="navy">
            <div className="grid lg:grid-cols-[1fr_auto] lg:items-center">
              <div className="p-7 sm:p-9">
                <p className="text-label font-bold uppercase tracking-[0.12em] text-gold-300">
                  {project.paidAccess.eyebrow}
                </p>
                <h2 className="mt-4 text-heading-3 font-semibold text-white">
                  {lockedAccessCopy.dataset.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-navy-200">
                  {promotionMessage}
                </p>
              </div>
              <div className="m-7 mt-0 flex flex-col gap-2 sm:m-9 sm:mt-0 lg:mt-9">
                <a className="min-h-12 rounded-control border border-white/20 bg-white px-6 py-3 text-center font-semibold text-navy-950 transition-transform hover:-translate-y-0.5 hover:bg-coral-50" href={`mailto:${accessContact.email}`}>{accessContact.email}</a>
                <a className="text-center text-sm font-semibold text-gold-300 hover:text-white" href={accessContact.phoneHref}>{accessContact.phone}</a>
              </div>
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
