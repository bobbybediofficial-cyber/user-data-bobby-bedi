import { DataCatalogClient } from "@/components/data-catalog/data-catalog-client";
import { DatasetUnavailable } from "@/components/data-catalog/dataset-unavailable";
import { getProjectOrDefault, projects } from "@/content/projects";
import { loadPublicDataset } from "@/lib/data/dataset-loader.server";

interface DataCatalogRegionProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function DataCatalogRegion({ searchParams }: DataCatalogRegionProps) {
  const params = await searchParams;
  const requestedProject = Array.isArray(params.project) ? params.project[0] : params.project;
  const project = getProjectOrDefault(requestedProject);
  const result = await loadPublicDataset(project.slug);

  if (!result.ok) {
    return <DatasetUnavailable message={result.message} projectName={project.displayName} />;
  }

  const projectOptions = projects.map((item) => ({
    id: item.id,
    slug: item.slug,
    displayName: item.displayName,
    accent: item.accent,
  }));

  return (
    <DataCatalogClient
      dataset={result.data}
      project={{
        slug: project.slug,
        displayName: project.displayName,
        paidAccess: project.paidAccess,
      }}
      projectOptions={projectOptions}
    />
  );
}
