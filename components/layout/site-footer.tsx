import Link from "next/link";
import { BrandLockup } from "@/components/brand/brand-lockup";
import { buttonClassName } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { accessCallToAction, accessContact } from "@/content/access";
import { footerNavigation } from "@/content/navigation";
import { footerContent } from "@/content/pages";
import { siteConfig } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-navy-800 bg-navy-950 text-navy-100">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 border-t border-dashed border-coral-400/45" />
      <Container className="relative py-14 sm:py-16" size="wide">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(12rem,0.6fr)_minmax(16rem,0.8fr)] lg:gap-16">
          <div className="max-w-md">
            <BrandLockup className="[&_span]:text-white" showTagline />
            <p className="mt-5 text-sm leading-7 text-navy-200">{footerContent.summary}</p>
          </div>

          <nav aria-label="Footer sitemap">
            <h2 className="text-label font-bold uppercase tracking-[0.12em] text-gold-300">Sitemap</h2>
            <ul className="mt-5 grid gap-2">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link className="inline-flex min-h-10 items-center rounded-md text-sm font-semibold text-navy-200 transition-colors hover:text-white" href={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-label font-bold uppercase tracking-[0.12em] text-gold-300">Access enquiries</p>
            <h2 className="mt-4 text-2xl font-semibold text-white">{accessCallToAction.title}</h2>
            <p className="mt-3 text-sm leading-7 text-navy-200">{accessCallToAction.description}</p>
            <a className={buttonClassName({ className: "mt-6", size: "sm", variant: "inverse" })} href={accessCallToAction.href}>
              {accessCallToAction.label}
            </a>
            <a className="mt-3 block text-sm font-semibold text-gold-300 hover:text-white" href={accessContact.phoneHref}>{accessContact.phone}</a>
            {accessContact.isPlaceholder ? <p className="mt-3 text-xs text-navy-300">Placeholder contact — no checkout or transaction occurs here.</p> : null}
          </div>
        </div>

        <div className="mt-12 grid gap-5 border-t border-white/10 pt-7 text-xs leading-6 text-navy-300 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-3xl">{footerContent.privacyNotice}</p>
          <p>&copy; {siteConfig.copyrightStartYear}&ndash;present {siteConfig.name}. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}
