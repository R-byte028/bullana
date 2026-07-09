import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  target?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  target,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.3em] transition-all duration-300";

  const variants = {
    primary:
      "bg-[#00E5A8] text-[#05070B] hover:bg-[#00B894] shadow-[0_0_35px_rgba(0,229,168,0.25)]",
    secondary:
      "border border-[#00E5A8]/40 bg-white/5 text-white hover:border-[#00E5A8] hover:bg-[#00E5A8]/10",
    ghost: "border border-white/10 bg-transparent text-[#B0B7C3] hover:border-[#D4AF37] hover:text-white",
  };

  return (
    <Link
      href={href}
      target={target}
      rel={target ? "noreferrer" : undefined}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
