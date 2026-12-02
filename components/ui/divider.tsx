import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

interface DividerProps extends HTMLAttributes<HTMLHRElement> { decorative?: boolean }
export function Divider({ className, decorative = true, ...props }: DividerProps) {
  return <hr aria-hidden={decorative || undefined} className={cn("w-full border-0 border-t border-border-subtle", className)} {...props} />;
}
