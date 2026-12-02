import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export function SourceShowcaseSkeleton() {
  return (
    <Section aria-busy="true" aria-label="Loading curated source preview" tone="canvas">
      <Container size="wide">
        <div className="animate-pulse space-y-5 motion-reduce:animate-none">
          <div className="h-14 rounded-control bg-surface-muted" />
          <div className="h-[34rem] rounded-panel bg-navy-900/10" />
        </div>
      </Container>
    </Section>
  );
}
