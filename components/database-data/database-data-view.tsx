"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { DatabaseProjectSelector } from "@/components/database-data/database-project-selector";
import { MyndyDatabaseTable } from "@/components/database-data/myndy-database-table";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { MyndyPublicDatabaseRecord } from "@/lib/database/myndy-public-records";
import type { ProjectAccent } from "@/types/project";

export interface DatabaseProjectOption {
  id: string;
  slug: string;
  displayName: string;
  accent: ProjectAccent;
}

interface DatabaseDataViewProps {
  projectOptions: readonly DatabaseProjectOption[];
  records: readonly MyndyPublicDatabaseRecord[];
  selectedSlug: string;
}

export function DatabaseDataView({ projectOptions, records, selectedSlug }: DatabaseDataViewProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function selectProject(slug: string) {
    if (slug === selectedSlug) return;
    startTransition(() => {
      router.replace(slug === "myndy" ? "/database-data" : `/database-data?project=${encodeURIComponent(slug)}`, { scroll: false });
    });
  }

  const selectedProject = projectOptions.find((project) => project.slug === selectedSlug);

  return (
    <Section className="min-w-0 pb-14 pt-5 sm:pb-20" tone="canvas">
      <Container size="wide">
        <span aria-atomic="true" aria-live="polite" className="sr-only">
          {selectedProject?.displayName ?? "Myndy"} database selection loaded.
        </span>
        <DatabaseProjectSelector disabled={isPending} onSelect={selectProject} options={projectOptions} selectedSlug={selectedSlug} />

        <div aria-busy={isPending} className={isPending ? "mt-6 opacity-60 transition-opacity" : "mt-6 transition-opacity"}>
          {selectedSlug === "myndy" ? (
            <MyndyDatabaseTable records={records} />
          ) : (
            <Card className="border-coral-200 bg-coral-50 p-8 text-center sm:p-12">
              <p className="text-lg font-semibold text-ink-strong">If you want to get the full database, please contact me.</p>
            </Card>
          )}
        </div>
      </Container>
    </Section>
  );
}
