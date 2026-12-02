import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function DataCatalogSkeleton() {
  return (
    <Section aria-busy="true" aria-label="Loading public dataset" tone="canvas">
      <Container size="wide">
        <div className="animate-pulse space-y-6 motion-reduce:animate-none">
          <div className="h-12 w-44 rounded-control bg-surface-muted" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => <div className="h-16 rounded-card bg-surface-muted" key={index} />)}
          </div>
          <div className="h-[38rem] rounded-panel bg-surface-muted" />
        </div>
      </Container>
    </Section>
  );
}
