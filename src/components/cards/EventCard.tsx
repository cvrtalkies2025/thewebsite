import { CategoryChip } from "@/components/ui/LabelsAndDividers";
import type { ClubEvent } from "@/types/content";

interface EventCardProps {
  event: ClubEvent;
}

export function EventCard({ event }: EventCardProps) {
  const isAccentStatus =
    event.status === "Upcoming" || event.status === "Ongoing";

  return (
    <article
      className="group flex h-full flex-col border border-border-subtle bg-charcoal transition-colors duration-200 hover:border-border-strong focus-visible:outline-2 focus-visible:outline-cinema-red focus-visible:outline-offset-3"
    >
      {/* Image above information at every breakpoint — 4:5, natural colours, sharp corners */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-elevated">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={event.image.src}
          alt={event.image.alt}
          loading="lazy"
          style={{ objectPosition: event.image.focalPoint ?? "50% 50%" }}
          className="h-full w-full object-cover transition-transform duration-[280ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />
        <div className="absolute top-3 right-3 md:top-4 md:right-4">
          <CategoryChip
            tone={
              event.status === "Completed"
                ? "completed"
                : isAccentStatus
                  ? "accent"
                  : "subtle"
            }
          >
            {event.status}
          </CategoryChip>
        </div>
      </div>

      {/* Content in exact specified order */}
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <span className="font-sans text-[12px] font-medium tracking-[0.04em] text-muted-grey uppercase">
          {event.category}
        </span>

        <h3 className="mt-2.5 font-display text-[22px] font-semibold leading-[1.2] tracking-[-0.015em] text-warm-ivory lg:text-[24px]">
          {event.title}
        </h3>

        <hr className="my-5 border-0 border-t border-border-subtle" />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-grey">
              Conducted
            </span>
            <span className="mt-1.5 block font-sans text-[13px] leading-snug text-film-white">
              {event.dateDisplay}
            </span>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-grey">
              Registration Deadline
            </span>
            <span className="mt-1.5 block font-sans text-[13px] leading-snug text-film-white">
              {event.registrationDeadline ?? "Not Applicable"}
            </span>
          </div>

          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-muted-grey">
              Venue
            </span>
            <span className="mt-1.5 block font-sans text-[13px] leading-snug text-film-white">
              {event.venue ?? "Venue TBD"}
            </span>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <span className="inline-flex items-center gap-1.5 font-sans text-[14px] font-medium text-warm-ivory transition-colors duration-200 group-hover:text-cinema-red">
            <span>Explore Event</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-[3.5px]"
            >
              →
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}
