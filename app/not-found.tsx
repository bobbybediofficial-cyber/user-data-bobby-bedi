import type { Metadata } from "next";
import { BackgroundMotif } from "@/components/brand/background-motif";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: `The requested ${siteConfig.name} page could not be found.`,
};

export default function NotFound() {
  return (
    <Section className="flex min-h-[36rem] items-center overflow-hidden" tone="surface">
      <BackgroundMotif className="absolute -right-40 top-2 w-[42rem] opacity-40" />
      <Container className="relative" size="content">
        <p className="text-label font-bold uppercase tracking-[0.12em] text-coral-700">Error 404</p>
        <h1 className="mt-4 max-w-[13ch] text-heading-1 font-semibold">This page is outside the catalog.</h1>
        <p className="mt-6 max-w-xl text-body-lg text-ink-muted">
          The address may be outdated or mistyped. Return to the public Users Data preview to continue exploring.
        </p>
        <ButtonLink className="mt-8" href="/" size="lg">Return to Users Data</ButtonLink>
      </Container>
    </Section>
  );
}
