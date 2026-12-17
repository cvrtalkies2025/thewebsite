import type { ReactNode } from "react";

interface TechnicalLabelProps {
  children: ReactNode;
  accent?: boolean;
  className?: string;
}

export function TechnicalLabel({
  children,
  accent = false,
  className = "",
}: TechnicalLabelProps) {
  return (
    <span
      className={`type-technical inline-flex items-center gap-2 ${
        accent ? "text-cinema-red" : "text-muted-grey"
      } ${className}`}
    >
      {children}
    </span>
  );
}

interface CategoryChipProps {
  children: ReactNode;
  tone?: "neutral" | "accent" | "completed" | "subtle";
  className?: string;
}

export function CategoryChip({
  children,
  tone = "neutral",
  className = "",
}: CategoryChipProps) {
  const toneClasses =
    tone === "completed"
      ? "bg-cinema-red text-white border border-cinema-red"
      : tone === "accent"
      ? "bg-red-soft text-warm-ivory border border-cinema-red/40"
      : tone === "subtle"
        ? "bg-charcoal/90 text-film-white border border-border-subtle"
        : "bg-surface-elevated text-film-white border border-border-subtle";

  return (
    <span
      className={`inline-flex items-center rounded-[3px] px-2.5 py-1 font-sans text-[12px] font-medium leading-none tracking-[0.01em] ${toneClasses} ${className}`}
    >
      {children}
    </span>
  );
}

interface EditorialDividerProps {
  variant?: "standard" | "emphasis" | "accent";
  className?: string;
}

export function EditorialDivider({
  variant = "standard",
  className = "",
}: EditorialDividerProps) {
  if (variant === "accent") {
    return (
      <div className={`flex items-center ${className}`} aria-hidden="true">
        <span className="h-px w-12 shrink-0 bg-cinema-red" />
        <span className="h-px flex-1 bg-border-subtle" />
      </div>
    );
  }

  return (
    <hr
      aria-hidden="true"
      className={`border-0 border-t ${
        variant === "emphasis" ? "border-border-strong" : "border-border-subtle"
      } ${className}`}
    />
  );
}

export function ClosedTicketBadge({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <span className="relative inline-flex h-8 w-[92px] shrink-0 items-center justify-center font-sans text-[12px] font-medium leading-none tracking-[0.01em] text-warm-ivory">
      <svg
        aria-hidden="true"
        viewBox="0 0 96 32"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <path
          d="M10 1H86C86 5 92 5 92 9C92 13 86 13 86 16C86 19 92 19 92 23C92 27 86 27 86 31H10C10 27 4 27 4 23C4 19 10 19 10 16C10 13 4 13 4 9C4 5 10 5 10 1Z"
          stroke="#B52E32"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="relative z-10">{children}</span>
    </span>
  );
}
