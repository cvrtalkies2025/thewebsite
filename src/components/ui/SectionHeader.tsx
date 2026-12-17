import type { ReactNode } from "react";
import { EditorialTextLink } from "./Buttons";
import { EditorialDivider, TechnicalLabel } from "./LabelsAndDividers";

interface PageHeaderProps {
  technicalLabel?: string;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function PageHeader({
  technicalLabel,
  title,
  description,
  action,
  className = "",
}: PageHeaderProps) {
  return (
    <header className={`mb-12 lg:mb-16 ${className}`}>
      {technicalLabel ? (
        <div className="mb-4">
          <TechnicalLabel accent>{technicalLabel}</TechnicalLabel>
        </div>
      ) : null}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <h1 className="type-h1 text-warm-ivory">{title}</h1>
          {description ? (
            <p className="type-body-lg mt-5 text-muted-grey">{description}</p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      <EditorialDivider variant="accent" className="mt-8 lg:mt-10" />
    </header>
  );
}

interface SectionHeaderProps {
  technicalLabel?: string;
  title: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
  className?: string;
}

export function SectionHeader({
  technicalLabel,
  title,
  description,
  actionHref,
  actionLabel,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`mb-8 ${className}`}>
      {technicalLabel ? (
        <div className="mb-3">
          <TechnicalLabel>{technicalLabel}</TechnicalLabel>
        </div>
      ) : null}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h2 className="type-section-h2 text-warm-ivory">{title}</h2>
          {description ? (
            <p className="mt-3 font-sans text-[14px] leading-relaxed text-muted-grey md:text-[16px]">
              {description}
            </p>
          ) : null}
        </div>
        {actionHref && actionLabel ? (
          <div className="shrink-0">
            <EditorialTextLink href={actionHref}>
              {actionLabel}
            </EditorialTextLink>
          </div>
        ) : null}
      </div>
    </div>
  );
}
