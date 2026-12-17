import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";
type Size = "standard" | "compact";

const baseClasses =
  "group inline-flex items-center justify-center gap-2.5 rounded-[3px] font-sans text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-cinema-red focus-visible:outline-offset-3 disabled:cursor-not-allowed disabled:opacity-45";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-cinema-red text-white hover:bg-red-hover border border-cinema-red hover:border-red-hover",
  secondary:
    "bg-transparent border border-cinema-red text-warm-ivory hover:bg-cinema-red hover:text-white",
};

const sizeClasses: Record<Size, string> = {
  standard: "h-12 px-6 min-h-[48px]",
  compact: "h-10 px-5 min-h-[44px] md:min-h-[40px] text-[14px]",
};

interface EditorialButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  children: ReactNode;
}

export function EditorialButton({
  variant = "primary",
  size = "standard",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: EditorialButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="inline-block h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
      ) : null}
      {children}
    </button>
  );
}

interface EditorialLinkButtonProps {
  href: string;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  className?: string;
  children: ReactNode;
}

export function EditorialLinkButton({
  href,
  variant = "primary",
  size = "standard",
  external = false,
  className = "",
  children,
}: EditorialLinkButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

interface EditorialTextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
  children: ReactNode;
  className?: string;
}

export function EditorialTextLink({
  href,
  external = false,
  children,
  className = "",
  ...props
}: EditorialTextLinkProps) {
  const classes = `group inline-flex items-center gap-2 font-sans text-[14px] font-medium text-warm-ivory transition-colors duration-200 hover:text-film-white ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        <span className="editorial-link-underline">{children}</span>
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[1px]"
        >
          ↗
        </span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      <span className="editorial-link-underline">{children}</span>
      <span
        aria-hidden="true"
        className="inline-block transition-transform duration-200 group-hover:translate-x-[4px]"
      >
        →
      </span>
    </Link>
  );
}
