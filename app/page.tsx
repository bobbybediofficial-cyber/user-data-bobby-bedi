import type { Metadata } from "next";
import { Suspense } from "react";
import { DataCatalogRegion } from "@/components/data-catalog/data-catalog-region";
import { DataCatalogSkeleton } from "@/components/data-catalog/data-catalog-skeleton";

export const metadata: Metadata = {
  title: "Users Data",
  description:
    "Browse authorized public CSV previews for Red Spectrum, Factiiv, Stakkz, and Myndy.",
};

export default function Home({ searchParams }: PageProps<"/">) {
  return (
    <div className="flex-1">
      <Suspense fallback={<DataCatalogSkeleton />}>
        <DataCatalogRegion searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
