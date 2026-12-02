"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section aria-labelledby="route-error-title" className="flex min-h-[36rem] items-center bg-surface py-section-compact">
      <div className="mx-auto w-full max-w-content px-gutter">
        <p className="text-label font-bold uppercase tracking-[0.12em] text-coral-700">Temporary interruption</p>
        <h1 className="mt-4 max-w-[14ch] text-heading-1 font-semibold" id="route-error-title">We could not load this page.</h1>
        <p className="mt-6 max-w-xl text-body-lg text-ink-muted">No restricted information was exposed. Try the request again, or return using the site navigation.</p>
        <Button className="mt-8" onClick={retry} size="lg">Try again</Button>
      </div>
    </section>
  );
}
