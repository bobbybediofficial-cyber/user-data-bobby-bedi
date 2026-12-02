import Image from "next/image";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface BrandMarkProps extends HTMLAttributes<HTMLSpanElement> {
  title?: string;
}

export function BrandMark({ className, title, ...props }: BrandMarkProps) {
  return (
    <span className={cn("relative block size-10 shrink-0 overflow-hidden rounded-full", className)} {...props}>
      <Image alt={title ?? ""} className="h-full w-full object-contain" height={150} priority src="/red-spectrum-logo.jpg" width={150} />
    </span>
  );
}
