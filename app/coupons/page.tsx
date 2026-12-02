import type { Metadata } from "next";
import { Suspense } from "react";
import { CouponsRegion } from "@/components/coupons/coupons-region";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Coupons",
  description: "Review the Myndy dummy coupon catalog.",
};

export default function CouponsPage({ searchParams }: PageProps<"/coupons">) {
  return (
    <div className="flex-1">
      <Section className="pb-0 pt-8 sm:pt-10" tone="canvas">
        <Container size="wide">
          <h1 className="font-display text-heading-2 font-semibold text-ink-strong">Coupons</h1>
        </Container>
      </Section>

      <Suspense fallback={null}>
        <CouponsRegion searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
