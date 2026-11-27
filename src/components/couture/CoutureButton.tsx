import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type PointerEvent } from "react";
import { cn } from "@/lib/utils";
import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

export const coutureButton = cva(
   "group relative inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-8 py-4 text-[0.72rem] font-medium transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 aria-busy:cursor-wait",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:-translate-y-0.5 hover:bg-burgundy hover:shadow-[var(--shadow-couture)]",
        secondary: "border border-gold/70 bg-transparent text-ivory hover:bg-ivory hover:text-ink",
        secondaryDark: "border border-ink/40 bg-transparent text-ink hover:bg-ink hover:text-ivory",
        glass: "liquid-glass text-ivory hover:-translate-y-0.5",
        metal: "",
        gold: "bg-gold text-ink hover:-translate-y-0.5 hover:bg-ivory",
         ivory: "bg-ivory text-ink hover:bg-warm-white hover:-translate-y-0.5",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type Variant = VariantProps<typeof coutureButton>;

function trackPointer(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export const Arrow = () => (
  <span aria-hidden className="inline-block transition-transform duration-500 group-hover:translate-x-1.5">→</span>
);

export const CoutureLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & Variant>(
  ({ className, variant, onPointerMove, children, href = "#", ...p }, ref) =>
    variant === "metal" ? (
      <LiquidMetalButton ref={ref} href={href} className={className} {...p}>{children}</LiquidMetalButton>
    ) : (
    <a ref={ref} className={cn(coutureButton({ variant }), className)}
      onPointerMove={(e) => { if (variant === "glass") trackPointer(e); onPointerMove?.(e); }} href={href} {...p}>{children}</a>
    ),
);
CoutureLink.displayName = "CoutureLink";

export const CoutureButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & Variant & { loading?: boolean }>(
  ({ className, variant, loading, children, disabled, ...p }, ref) =>
    variant === "metal" ? (
      <LiquidMetalButton ref={ref} loading={loading} disabled={disabled} className={className} {...p}>{children}</LiquidMetalButton>
    ) : (
    <button ref={ref} disabled={disabled || loading} aria-busy={loading || undefined}
      className={cn(coutureButton({ variant }), className)}
      onPointerMove={variant === "glass" ? trackPointer : undefined} {...p}>
      <span className={cn("inline-flex items-center gap-3", loading && "invisible")}>{children}</span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center" aria-label="Sending">
          <span className="h-4 w-4 animate-spin rounded-full border border-current border-t-transparent" />
        </span>
      )}
    </button>
    ),
);
CoutureButton.displayName = "CoutureButton";
