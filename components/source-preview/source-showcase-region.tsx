import { SourceShowcaseClient } from "@/components/source-preview/source-showcase-client";
import { getProjectOrDefault, projects } from "@/content/projects";
import { getSourcePreview } from "@/content/source-previews";
import { highlightSnippet } from "@/lib/source-preview/highlight";

interface SourceShowcaseRegionProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function SourceShowcaseRegion({ searchParams }: SourceShowcaseRegionProps) {
  const params = await searchParams;
  const requestedProject = Array.isArray(params.project) ? params.project[0] : params.project;
  const project = getProjectOrDefault(requestedProject);
  const preview = getSourcePreview(project.slug);
  const projectOptions = projects.map((item) => ({
    id: item.id,
    slug: item.slug,
    displayName: item.displayName,
    accent: item.accent,
  }));
  const files = preview.files.map((file) => ({
    ...file,
    lines: highlightSnippet(file.code, file.language),
  }));

  return (
    <SourceShowcaseClient
      files={files}
      preview={{
        curationNote: preview.curationNote,
        isCompleteSource: preview.isCompleteSource,
      }}
      project={{
        slug: project.slug,
        displayName: project.displayName,
      }}
      projectOptions={projectOptions}
    />
  );
}
