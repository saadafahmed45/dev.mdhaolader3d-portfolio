"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

/**
 * Premium editorial button component with micro-interactions.
 * 
 * @param {string} variant - 'primary' | 'secondary' | 'ghost' | 'outline'
 * @param {string} size - 'sm' | 'md' | 'lg'
 * @param {string} href - Optional link target. If provided, renders an Next.js Link.
 * @param {boolean} showArrow - Whether to display the editorial arrow icon.
 * @param {string} className - Additional CSS classes.
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  showArrow = false,
  className = "",
  target,
  rel,
  ...props
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-300 ease-out select-none group relative overflow-hidden focus-visible:outline-accent";

  const sizeStyles = {
    sm: "text-xs px-4 py-2 gap-1.5 rounded-full",
    md: "text-sm px-6 py-3 gap-2 rounded-full",
    lg: "text-base px-8 py-4 gap-2.5 rounded-full font-semibold",
  };

  const variantStyles = {
    primary:
      "bg-accent text-background hover:bg-accent-hover active:scale-[0.98] shadow-sm font-semibold tracking-wide",
    secondary:
      "bg-surface border border-border text-primary hover:border-accent hover:text-accent active:scale-[0.98]",
    outline:
      "border border-border text-primary hover:border-accent hover:text-accent bg-transparent active:scale-[0.98]",
    ghost:
      "text-secondary hover:text-accent p-0 bg-transparent hover:bg-transparent",
  };

  const combinedStyles = `${baseStyles} ${sizeStyles[size] || sizeStyles.md} ${
    variantStyles[variant] || variantStyles.primary
  } ${className}`;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="relative z-10 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          size={size === "sm" ? 14 : size === "lg" ? 18 : 16}
        />
      )}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={combinedStyles}
        target={target}
        rel={rel}
        {...props}
      >
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={combinedStyles} {...props}>
      {content}
    </button>
  );
}
