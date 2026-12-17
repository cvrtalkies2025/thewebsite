import {
  CategoryChip,
  ClosedTicketBadge,
  TechnicalLabel,
} from "@/components/ui/LabelsAndDividers";
import type { Competition } from "@/types/content";

interface ActiveCompetitionCardProps {
  competition: Competition;
}

export function ActiveCompetitionCard({
  competition,
}: ActiveCompetitionCardProps) {
  return (
    <article className="grid h-auto grid-cols-1 overflow-hidden border border-border-subtle bg-charcoal lg:h-[420px] lg:grid-cols-12">
      {/* Information Left (~60%) */}
      <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-7 lg:p-10">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <TechnicalLabel accent>
              {competition.sequenceNumber} / {competition.category}
            </TechnicalLabel>
            {competition.status === "CLOSED" ? (
              <ClosedTicketBadge>CLOSED</ClosedTicketBadge>
            ) : (
              <CategoryChip tone="accent">{competition.status}</CategoryChip>
            )}
          </div>

          <h3 className="type-h2 mt-5 text-warm-ivory">{competition.title}</h3>

          <p className="type-body-md mt-4 max-w-2xl text-muted-grey">
            {competition.description}
          </p>
        </div>

        <div className="mt-8 border-t border-border-subtle pt-6">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-wrap gap-6 md:gap-8">
              <div>
                <span className="type-technical block text-muted-grey">
                  SUBMISSION DEADLINE
                </span>
                <span className="mt-1.5 block font-mono text-[13px] text-warm-ivory">
                  {competition.submissionDeadline}
                </span>
              </div>

              <div>
                <span className="type-technical block text-muted-grey">
                  ENTRY FEE
                </span>
                <span className="mt-1.5 block font-mono text-[13px] text-warm-ivory">
                  {competition.entryFee}
                </span>
              </div>
            </div>

            <div className="shrink-0 sm:self-end">
              {competition.status === "CLOSED" ||
              competition.status === "Submissions Closed" ||
              competition.status === "Completed" ? (
                <span
                  aria-disabled="true"
                  className="inline-flex h-12 min-h-[48px] cursor-not-allowed items-center justify-center gap-2.5 rounded-[3px] border border-cinema-red/50 bg-cinema-red/20 px-6 font-sans text-[15px] font-semibold text-warm-ivory/80 opacity-70"
                >
                  <span>Register</span>
                </span>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex h-12 min-h-[48px] cursor-not-allowed items-center justify-center gap-2.5 rounded-[3px] border border-cinema-red/50 bg-cinema-red/20 px-6 font-sans text-[15px] font-semibold text-warm-ivory/80 opacity-70"
                >
                  <span>Register</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Artwork Right (~40%, preferred 3:4 on desktop) */}
      <div
        aria-label={`View artwork and details for ${competition.title}`}
        className="relative aspect-[4/3] h-full w-full overflow-hidden border-t border-border-subtle bg-surface-elevated lg:col-span-5 lg:aspect-auto lg:border-t-0 lg:border-l"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={competition.artwork.src}
          alt={competition.artwork.alt}
          loading="lazy"
          style={{ objectPosition: competition.artwork.focalPoint ?? "50% 50%" }}
          className="h-full w-full object-cover transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
      </div>
    </article>
  );
}

interface CompetitionArchiveRowProps {
  competition: Competition;
}

export function CompetitionArchiveRow({
  competition,
}: CompetitionArchiveRowProps) {
  return (
    <div className="group grid grid-cols-1 items-center gap-4 border-b border-border-subtle py-6 transition-colors duration-200 md:grid-cols-12 md:gap-6">
      {/* Oversized Sequence Number */}
      <div className="md:col-span-2">
        <span className="font-display text-[36px] font-bold leading-none tracking-[-0.04em] text-border-strong transition-colors duration-200 group-hover:text-cinema-red md:text-[44px]">
          {competition.sequenceNumber}
        </span>
      </div>

      {/* Title & Category/Year */}
      <div className="md:col-span-6">
        <span
          className="inline-block font-display text-[20px] font-semibold tracking-[-0.01em] text-warm-ivory transition-colors duration-200 hover:text-film-white md:text-[22px]"
        >
          {competition.title}
        </span>
        <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-[12px] uppercase tracking-[0.06em] text-muted-grey">
          <span>{competition.category}</span>
          <span aria-hidden="true">·</span>
          <span>{competition.year}</span>
        </div>
      </div>

      {/* Status */}
      <div className="md:col-span-2">
        <CategoryChip
          tone={
            competition.status === "CLOSED" ||
            competition.status === "Submissions Closed" ||
            competition.status === "Completed"
              ? "neutral"
              : "accent"
          }
        >
          {competition.status}
        </CategoryChip>
      </div>

      {/* Results link ONLY when results are published */}
      <div className="flex items-center md:col-span-2 md:justify-end">
        {competition.resultsPublished ? (
          <span
            className="group/res inline-flex items-center gap-2 font-sans text-[14px] font-medium text-cinema-red transition-colors duration-200 hover:text-warm-ivory"
          >
            <span className="editorial-link-underline">View Results</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover/res:translate-x-[3.5px]"
            >
              →
            </span>
          </span>
        ) : (
          <span
            className="inline-flex items-center gap-2 font-sans text-[13px] text-muted-grey transition-colors duration-200 hover:text-film-white"
          >
            <span>Details</span>
            <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </div>
  );
}
