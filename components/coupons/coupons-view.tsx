"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { CouponProjectSelector } from "@/components/coupons/coupon-project-selector";
import { MyndyCouponsTable } from "@/components/coupons/myndy-coupons-table";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import type { MyndyDemoCoupon } from "@/content/myndy-coupons";
import type { ProjectAccent } from "@/types/project";

export interface CouponProjectOption {
  id: string;
  slug: string;
  displayName: string;
  accent: ProjectAccent;
}

interface CouponsViewProps {
  coupons: readonly MyndyDemoCoupon[];
  projectOptions: readonly CouponProjectOption[];
  selectedSlug: string;
}

export function CouponsView({ coupons, projectOptions, selectedSlug }: CouponsViewProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const selectedProject = projectOptions.find((project) => project.slug === selectedSlug);

  function selectProject(slug: string) {
    if (slug === selectedSlug) return;
    startTransition(() => {
      router.replace(slug === "myndy" ? "/coupons" : `/coupons?project=${encodeURIComponent(slug)}`, { scroll: false });
    });
  }

  return (
    <Section className="min-w-0 pb-14 pt-5 sm:pb-20" tone="canvas">
      <Container size="wide">
        <span aria-atomic="true" aria-live="polite" className="sr-only">{selectedProject?.displayName ?? "Myndy"} coupon selection loaded.</span>
        <CouponProjectSelector disabled={isPending} onSelect={selectProject} options={projectOptions} selectedSlug={selectedSlug} />
        <div aria-busy={isPending} className={isPending ? "mt-6 opacity-60 transition-opacity" : "mt-6 transition-opacity"}>
          {selectedSlug === "myndy" ? (
            <MyndyCouponsTable coupons={coupons} />
          ) : (
            <Card className="border-coral-200 bg-coral-50 p-8 text-center sm:p-12">
              <p className="text-lg font-semibold text-ink-strong">If you want to get {selectedProject?.displayName ?? "this project"} coupons, please contact me.</p>
            </Card>
          )}
        </div>
      </Container>
    </Section>
  );
}
