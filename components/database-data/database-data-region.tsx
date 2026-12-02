import { DatabaseDataView } from "@/components/database-data/database-data-view";
import { projects } from "@/content/projects";
import { loadMyndyPublicDatabaseRecords } from "@/lib/database/load-myndy-public-data";

interface DatabaseDataRegionProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function DatabaseDataRegion({ searchParams }: DatabaseDataRegionProps) {
  const params = await searchParams;
  const requestedProject = Array.isArray(params.project) ? params.project[0] : params.project;
  const selectedSlug = projects.some((project) => project.slug === requestedProject) ? requestedProject! : "myndy";
  const records = selectedSlug === "myndy" ? await loadMyndyPublicDatabaseRecords() : [];
  const projectOptions = projects.map((project) => ({
    id: project.id,
    slug: project.slug,
    displayName: project.displayName,
    accent: project.accent,
  }));

  return <DatabaseDataView projectOptions={projectOptions} records={records} selectedSlug={selectedSlug} />;
}
