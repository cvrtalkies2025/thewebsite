import { CategoryChip, TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import type { ResourceItem } from "@/types/content";

interface ResourceCardProps {
  resource: ResourceItem;
  onOpenInternal?: (resource: ResourceItem) => void;
}

export function ResourceCard({ resource, onOpenInternal }: ResourceCardProps) {
  return (
    <article className="group flex h-full flex-col border border-border-subtle bg-charcoal transition-colors duration-200 hover:border-border-strong">
      {/* Landscape 16:9 image, sharp corners */}
      <div className="aspect-video w-full overflow-hidden border-b border-border-subtle bg-surface-elevated">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={resource.image.src}
          alt={resource.image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CategoryChip tone="neutral">{resource.category}</CategoryChip>
        </div>

        <h3 className="mt-4 font-display text-[20px] font-semibold leading-[1.24] tracking-[-0.01em] text-warm-ivory">
          {resource.title}
        </h3>

        <p className="mt-2.5 flex-1 font-sans text-[14px] leading-[1.58] text-muted-grey">
          {resource.description}
        </p>

        <div className="mt-5 border-t border-border-subtle pt-4">
          <TechnicalLabel className="mb-3 block">
            {resource.resourceType}
          </TechnicalLabel>

          {resource.isDownload && resource.href ? (
            <a
              href={resource.href}
              download={resource.downloadFilename}
              className="group/act inline-flex min-h-[44px] items-center gap-2 font-sans text-[14px] font-semibold text-warm-ivory transition-colors duration-200 hover:text-cinema-red"
            >
              <span className="editorial-link-underline">
                Download Template
              </span>
              <span aria-hidden="true">↓</span>
            </a>
          ) : resource.href ? (
            <a
              href={resource.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/act inline-flex min-h-[44px] items-center gap-2 font-sans text-[14px] font-semibold text-warm-ivory transition-colors duration-200 hover:text-cinema-red"
            >
              <span className="editorial-link-underline">Explore Resource</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover/act:translate-x-[3px] group-hover/act:-translate-y-[1px]"
              >
                ↗
              </span>
            </a>
          ) : resource.internalDetail && onOpenInternal ? (
            <button
              type="button"
              onClick={() => onOpenInternal(resource)}
              className="group/act inline-flex min-h-[44px] items-center gap-2 font-sans text-[14px] font-semibold text-warm-ivory transition-colors duration-200 hover:text-cinema-red"
            >
              <span className="editorial-link-underline">Read Study Guide</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover/act:translate-x-[3.5px]"
              >
                →
              </span>
            </button>
          ) : (
            <span className="inline-flex min-h-[44px] items-center font-mono text-[11px] uppercase tracking-[0.06em] text-text-disabled">
              URL Pending Configuration
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
