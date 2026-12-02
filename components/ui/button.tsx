import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "quiet" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";
const variants: Record<ButtonVariant, string> = {
  primary: "border-coral-500 bg-coral-500 text-white shadow-[0_10px_30px_rgb(238_98_87_/_0.22)] hover:-translate-y-0.5 hover:border-coral-600 hover:bg-coral-600 active:translate-y-0",
  secondary: "border-border bg-surface text-ink-strong hover:-translate-y-0.5 hover:border-coral-300 hover:bg-coral-50 active:translate-y-0",
  quiet: "border-transparent bg-transparent text-ink-strong hover:bg-surface-muted active:bg-surface-coral",
  inverse: "border-white/20 bg-white text-navy-950 hover:-translate-y-0.5 hover:bg-coral-50 active:translate-y-0",
};
const sizes: Record<ButtonSize, string> = { sm: "min-h-10 px-4 py-2 text-sm", md: "min-h-11 px-5 py-2.5 text-sm", lg: "min-h-12 px-6 py-3 text-base" };

export function buttonClassName({ className, size = "md", variant = "primary" }: { className?: string; size?: ButtonSize; variant?: ButtonVariant } = {}) {
  return cn("motion-safe-transform inline-flex items-center justify-center gap-2 rounded-control border font-semibold leading-none no-underline disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", variants[variant], sizes[size], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> { size?: ButtonSize; variant?: ButtonVariant }
export function Button({ className, size, type = "button", variant, ...props }: ButtonProps) {
  return <button className={buttonClassName({ className, size, variant })} type={type} {...props} />;
}

interface ButtonLinkProps extends ComponentProps<typeof Link> { children: ReactNode; size?: ButtonSize; variant?: ButtonVariant }
export function ButtonLink({ children, className, size, variant, ...props }: ButtonLinkProps) {
  return <Link className={buttonClassName({ className, size, variant })} {...props}>{children}</Link>;
}
