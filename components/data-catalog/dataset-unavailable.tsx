import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

interface DatasetUnavailableProps {
  message: string;
  projectName: string;
}

export function DatasetUnavailable({ message, projectName }: DatasetUnavailableProps) {
  return (
    <Section tone="canvas">
      <Container size="wide">
        <Card className="mx-auto max-w-3xl text-center" tone="coral">
          <Badge tone="coral">Preview unavailable</Badge>
          <h2 className="mt-5 text-heading-3 font-semibold">{projectName} data could not be displayed safely.</h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-muted">{message}</p>
          <p className="mt-3 text-sm text-ink-subtle">No partial or unvalidated CSV values have been sent to the browser.</p>
        </Card>
      </Container>
    </Section>
  );
}
