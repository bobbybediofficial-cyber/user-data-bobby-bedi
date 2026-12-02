import Image from "next/image";
import type { MyndyDemoCoupon } from "@/content/myndy-coupons";

interface MyndyCouponsTableProps {
  coupons: readonly MyndyDemoCoupon[];
}

export function MyndyCouponsTable({ coupons }: MyndyCouponsTableProps) {
  return (
    <div>
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="text-heading-3 font-semibold text-ink-strong">Myndy</h2>
        <p className="text-sm font-semibold text-ink-muted">
          {coupons.length} coupons
        </p>
      </div>
      <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-ink-muted sm:hidden">
        <span aria-hidden="true">↔</span> Swipe to view every column
      </p>
      <div
        aria-label="Myndy coupon table. Scroll vertically and horizontally to review coupons."
        className="max-h-[38rem] overflow-auto overscroll-contain rounded-card border border-border bg-surface shadow-card sm:max-h-[44rem]"
        role="region"
        tabIndex={0}
      >
        <table className="w-full min-w-[104rem] border-collapse text-left text-sm">
          <caption className="sr-only">Myndy dummy coupon catalog</caption>
          <thead className="sticky top-0 z-10 bg-navy-900 text-white shadow-[0_1px_0_rgb(255_255_255_/_0.12)]">
            <tr>
              {[
                "Row",
                "Coupon",
                "Code",
                "Discount",
                "Valid until",
                "Usage",
                "Status",
                "Reference image",
              ].map((heading) => (
                <th
                  className="whitespace-nowrap border-b border-navy-800 px-4 py-4 text-xs font-bold uppercase tracking-[0.08em] first:pl-5"
                  key={heading}
                  scope="col"
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {coupons.map((coupon, index) => (
              <tr
                className="align-middle odd:bg-surface even:bg-surface-muted/45 hover:bg-coral-50/70"
                key={coupon.id}
              >
                <th
                  className="whitespace-nowrap px-4 py-4 pl-5 font-mono text-xs font-medium text-ink-subtle"
                  scope="row"
                >
                  {index + 1}
                </th>
                <td className="min-w-64 px-4 py-4">
                  <p className="font-semibold text-ink-strong">{coupon.name}</p>
                  <p className="mt-1 max-w-72 text-xs leading-5 text-ink-muted">
                    {coupon.description}
                  </p>
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <code className="rounded-control border border-navy-200 bg-navy-50 px-3 py-2 text-xs font-bold text-navy-700">
                    {coupon.code}
                  </code>
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-semibold text-ink-strong">
                  {coupon.discount}
                </td>
                <td className="min-w-52 whitespace-nowrap px-4 py-4 text-ink-muted">
                  {coupon.validUntil}
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-semibold text-ink-strong">
                  {coupon.usage}
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <span
                    className={
                      coupon.status === "active"
                        ? "rounded-pill bg-emerald-50 px-3 py-1.5 text-xs font-bold capitalize text-emerald-700"
                        : "rounded-pill bg-navy-50 px-3 py-1.5 text-xs font-bold capitalize text-navy-600"
                    }
                  >
                    {coupon.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <a
                    aria-label={`Open reference image for ${coupon.name}`}
                    className="block w-32 overflow-hidden rounded-control border border-border bg-navy-950 shadow-sm transition-transform hover:-translate-y-0.5"
                    href={coupon.image}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Image
                      alt=""
                      className="h-16 w-full object-cover object-left"
                      height={699}
                      loading="lazy"
                      src={coupon.image}
                      width={1335}
                    />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
