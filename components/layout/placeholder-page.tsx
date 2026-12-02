import { BackgroundMotif } from "@/components/brand/background-motif";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/content/projects";
import type { PageIntroduction } from "@/types/content";

interface PlaceholderPageProps {
  introduction: PageIntroduction;
  note: string;
}

export function PlaceholderPage({ introduction, note }: PlaceholderPageProps) {
  return (
    <Section className="min-h-[38rem] overflow-hidden" tone="surface">
      <div aria-hidden="true" className="surface-grid absolute inset-0 opacity-45" />
      <BackgroundMotif className="absolute -right-48 top-8 w-[42rem] max-w-none opacity-45" />
      <Container className="relative" size="wide">
        <SectionHeading as="h1" description={introduction.description} eyebrow={introduction.eyebrow} title={introduction.title} />
        <Card className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center" tone="muted">
          <div>
            <Badge tone="gold">Preview route</Badge>
            <h2 className="mt-5 text-heading-3 font-semibold">The full experience is coming in a later phase.</h2>
            <p className="mt-4 max-w-2xl text-ink-muted">{note}</p>
          </div>
          <ul aria-label="Projects planned for this page" className="flex max-w-md flex-wrap gap-2 lg:justify-end">
            {projects.map((project) => (
              <li className="rounded-pill border border-border bg-surface px-4 py-2 text-sm font-semibold text-ink-strong" key={project.id}>
                {project.displayName}
              </li>
            ))}
          </ul>
        </Card>
      </Container>
    </Section>
  );
}
