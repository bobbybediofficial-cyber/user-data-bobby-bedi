import type { Metadata } from "next";
import { Suspense } from "react";
import { SourceShowcaseRegion } from "@/components/source-preview/source-showcase-region";
import { SourceShowcaseSkeleton } from "@/components/source-preview/source-showcase-skeleton";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Project Source Code",
  description:
    "Explore short, authorized demonstration snippets and architecture notes for Red Spectrum, Factiiv, Stakkz, and Myndy.",
};

export default function SourceCodePage({ searchParams }: PageProps<"/source-code">) {
  return (
    <div className="flex-1">
      <Section className="pb-0 pt-8 sm:pt-10" tone="canvas">
        <Container size="wide">
          <h1 className="sr-only">Project Source Code</h1>
        </Container>
      </Section>

      <Suspense fallback={<SourceShowcaseSkeleton />}>
        <SourceShowcaseRegion searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
