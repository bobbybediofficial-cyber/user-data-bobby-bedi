import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ContainerSize = "copy" | "content" | "wide";
interface ContainerProps extends HTMLAttributes<HTMLDivElement> { size?: ContainerSize }
const sizes: Record<ContainerSize, string> = { copy: "max-w-copy", content: "max-w-content", wide: "max-w-wide" };

export function Container({ className, size = "content", ...props }: ContainerProps) {
  return <div className={cn("mx-auto w-full px-gutter", sizes[size], className)} {...props} />;
}
