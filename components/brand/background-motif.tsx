import type { SVGProps } from "react";
import { cn } from "@/lib/cn";

export function BackgroundMotif({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none select-none", className)} fill="none" viewBox="0 0 640 280" {...props}>
      <path d="M-30 56C72-4 126 18 182 84c62 73 133 67 196 5 73-71 149-82 292 10" stroke="var(--fd-coral-400)" strokeDasharray="7 13" strokeLinecap="round" strokeWidth="2" />
      <path d="M160 260c64-116 158-154 282-82 54 31 111 35 180-1" stroke="var(--fd-gold-300)" strokeDasharray="2 12" strokeLinecap="round" strokeWidth="3" />
      <circle cx="474" cy="52" fill="var(--fd-coral-100)" r="13" />
      <circle cx="474" cy="52" fill="var(--fd-coral-500)" r="4" />
    </svg>
  );
}
