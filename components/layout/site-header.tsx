import Link from "next/link";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { PrimaryNavigation } from "@/components/layout/primary-navigation";
import { PromotionBar } from "@/components/layout/promotion-bar";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/content/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-[var(--fd-header-height)] border-b border-border-subtle bg-surface/90 shadow-[0_1px_0_rgb(11_31_58_/_0.03)] backdrop-blur-xl supports-[backdrop-filter]:bg-surface/82">
      <PromotionBar />
      <Container className="flex h-[var(--fd-navbar-height)] items-center justify-between gap-5" size="wide">
          <Link aria-label={`${siteConfig.name} home`} className="rounded-control" href="/">
            <BrandLockup compact />
          </Link>
          <PrimaryNavigation />
          <MobileNavigation />
        </Container>
    </header>
  );
}
