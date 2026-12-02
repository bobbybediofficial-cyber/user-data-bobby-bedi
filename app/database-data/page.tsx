import type { Metadata } from "next";
import { Suspense } from "react";
import { DatabaseDataRegion } from "@/components/database-data/database-data-region";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Database Data",
  description: "Review the selected Myndy database data preview.",
};

export default function DatabaseDataPage({ searchParams }: PageProps<"/database-data">) {
  return (
    <div className="flex-1">
      <Section className="pb-0 pt-8 sm:pt-10" tone="canvas">
        <Container size="wide">
          <h1 className="font-display text-heading-2 font-semibold text-ink-strong">Database Data</h1>
        </Container>
      </Section>

      <Suspense fallback={null}>
        <DatabaseDataRegion searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
