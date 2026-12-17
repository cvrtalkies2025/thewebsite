import { TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import type { ConceptExample } from "@/types/content";

interface ConceptExampleCardProps {
  example: ConceptExample;
  onSelect: (example: ConceptExample) => void;
}

export function ConceptExampleCard({
  example,
  onSelect,
}: ConceptExampleCardProps) {
  return (
    <article className="group flex h-full flex-col border border-border-subtle bg-charcoal transition-colors duration-200 hover:border-border-strong">
      {/* Landscape 16:9 image, sharp corners */}
      <div className="aspect-video w-full overflow-hidden border-b border-border-subtle bg-surface-elevated">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={example.image.src}
          alt={example.image.alt}
          loading="lazy"
          style={{ objectPosition: example.image.focalPoint ?? "50% 50%" }}
          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <TechnicalLabel>{example.code}</TechnicalLabel>

        <h4 className="mt-2.5 font-display text-[20px] font-semibold leading-[1.24] tracking-[-0.01em] text-warm-ivory">
          {example.title}
        </h4>

        <p className="mt-2.5 flex-1 font-sans text-[14px] leading-[1.58] text-muted-grey">
          {example.shortDescription}
        </p>

        <div className="mt-5 border-t border-border-subtle pt-4">
          <button
            type="button"
            onClick={() => onSelect(example)}
            className="group/btn inline-flex min-h-[44px] items-center gap-2 rounded-[3px] border border-cinema-red bg-transparent px-4 font-sans text-[14px] font-semibold text-warm-ivory transition-colors duration-200 hover:bg-cinema-red hover:text-white"
          >
            <span>Detailed Breakdown</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover/btn:translate-x-[3px]"
            >
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
