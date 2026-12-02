import { BackgroundMotif } from "@/components/brand/background-motif";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { pageIntroductions, whyThisContent } from "@/content/pages";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Why This",
  description: pageIntroductions.whyThis.description,
};

export default function WhyThisPage() {
  return (
    <>
      <Section className="overflow-hidden" tone="surface">
        <div
          aria-hidden="true"
          className="surface-grid absolute inset-0 opacity-45"
        />
        <BackgroundMotif className="absolute -right-48 top-6 w-[44rem] max-w-none opacity-40" />
        <Container className="relative" size="wide">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.65fr)] lg:items-start">
            <article className="max-w-3xl text-base leading-8">
              <h1 className="sr-only">Why This</h1>
              <p>
                I worked with{" "}
                <a
                  className="font-semibold text-ink-strong underline decoration-coral-300 decoration-2 underline-offset-4 hover:text-coral-700"
                  href="https://www.linkedin.com/in/bobby-bedi-17b2211b2/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Bobby Bedi
                </a>{" "}
                as a software engineer across his businesses and products,
                including{" "}
                <a
                  className="font-semibold text-ink-strong underline decoration-coral-300 decoration-2 underline-offset-4 hover:text-coral-700"
                  href="https://www.theredspectrum.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Red Spectrum
                </a>
                ,{" "}
                <a
                  className="font-semibold text-ink-strong underline decoration-coral-300 decoration-2 underline-offset-4 hover:text-coral-700"
                  href="https://www.factiiv.io/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Factiiv
                </a>
                ,{" "}
                <a
                  className="font-semibold text-ink-strong underline decoration-coral-300 decoration-2 underline-offset-4 hover:text-coral-700"
                  href="https://www.stakkz.credit/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Stakkz
                </a>
                ,{" "}
                <a
                  className="font-semibold text-ink-strong underline decoration-coral-300 decoration-2 underline-offset-4 hover:text-coral-700"
                  href="https://myndy.ai/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Myndy
                </a>
                ,{" "}
                <a
                  className="font-semibold text-ink-strong underline decoration-coral-300 decoration-2 underline-offset-4 hover:text-coral-700"
                  href="https://truefundr.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Trufunder
                </a>
                , and{" "}
                <a
                  className="font-semibold text-ink-strong underline decoration-coral-300 decoration-2 underline-offset-4 hover:text-coral-700"
                  href="https://www.klikbase.com/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Klikbase
                </a>
                . I was responsible for approximately 90% of the work on Myndy,
                and I built the entire Myndy mobile application for iOS and
                Android.
              </p>
              <p className="mt-5">
                Despite working more than nine to ten hours a day, I have not
                received the salary or payment that I believe I am owed.
              </p>
              <p className="mt-5">
                When I asked why the payment had not been made, Bobby said that
                Myndy&apos;s sales were not performing well. In my view, that is
                not a reasonable basis for withholding payment for work already
                completed.
              </p>
              <p className="mt-5">
                For the past two months, I have repeatedly requested payment of
                the outstanding amount, but it remains unpaid.
              </p>
            </article>
            <figure className="border-l-4 border-coral-400 pl-6 sm:pl-8">
              <blockquote className="font-display text-2xl font-semibold leading-snug text-ink-strong sm:text-3xl">
                “{whyThisContent.thesis}”
              </blockquote>
              <figcaption className="mt-5 text-xs font-bold tracking-[0.12em] text-ink-subtle">
                {whyThisContent.thesisAttribution}
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>
    </>
  );
}
