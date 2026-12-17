import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

interface BrandMarkProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function BrandMark({
  href = "/",
  size = "md",
  className = "",
}: BrandMarkProps) {
  const logoSrc = SITE_CONFIG.assets.logoSrc;

  const content = logoSrc ? (
    <span className="inline-flex items-center gap-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoSrc}
        alt={SITE_CONFIG.assets.logoAlt}
        className={
          size === "lg"
            ? "h-14 w-auto object-contain"
            : size === "sm"
            ? "h-8 w-auto object-contain"
            : "h-12 w-auto object-contain"
        }
      />
    </span>
  ) : (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="relative flex h-6 w-6 items-center justify-center border border-border-strong"
      >
        <span className="h-2 w-2 bg-cinema-red" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[-0.03em] text-warm-ivory ${
            size === "lg"
              ? "text-[22px]"
              : size === "sm"
              ? "text-[16px]"
              : "text-[18px]"
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <span className="font-mono text-[9px] tracking-[0.16em] text-muted-grey uppercase">
          CVRCE FILM CLUB
        </span>
      </span>
    </span>
  );

  if (!href) {
    return <div className={className}>{content}</div>;
  }

  return (
    <Link
      href={href}
      aria-label={`${SITE_CONFIG.brandName} — Home`}
      className={`inline-flex items-center transition-opacity duration-200 hover:opacity-90 ${className}`}
    >
      {content}
    </Link>
  );
}
