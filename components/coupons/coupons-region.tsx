import { CouponsView } from "@/components/coupons/coupons-view";
import { myndyDemoCoupons } from "@/content/myndy-coupons";
import { projects } from "@/content/projects";

interface CouponsRegionProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function CouponsRegion({ searchParams }: CouponsRegionProps) {
  const params = await searchParams;
  const requestedProject = Array.isArray(params.project) ? params.project[0] : params.project;
  const selectedSlug = projects.some((project) => project.slug === requestedProject) ? requestedProject! : "myndy";
  const projectOptions = projects.map((project) => ({ id: project.id, slug: project.slug, displayName: project.displayName, accent: project.accent }));

  return <CouponsView coupons={myndyDemoCoupons} projectOptions={projectOptions} selectedSlug={selectedSlug} />;
}
