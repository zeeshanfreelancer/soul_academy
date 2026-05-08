import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-[#B55A17] text-white shadow-[0_12px_26px_rgba(181,90,23,0.25)] hover:bg-[#A65012] active:bg-[#8E430B]",
  secondary:
    "bg-white text-[#1B1B1B] shadow-[0_12px_26px_rgba(0,0,0,0.10)] hover:bg-[#FFF7ED] active:bg-[#FFE8CF]",
  ghost: "bg-transparent text-white/90 hover:bg-white/10 active:bg-white/15",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-[15px]",
  lg: "h-[46px] px-6 text-[15px]",
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
}: {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B55A17]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <button className={classes}>{children}</button>;
}

