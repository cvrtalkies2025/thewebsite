import type { Metadata } from "next";
import { EventCard } from "@/components/cards/EventCard";
import { EditorialDivider, TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import { PageHeader } from "@/components/ui/SectionHeader";
import { getEventsGrouped } from "@/data/events";
import type { EventStatus } from "@/types/content";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore upcoming, ongoing, and past screenings, filmmaking workshops, and collaborative sessions hosted by CVR TALKIES.",
};

const GROUP_ORDER: { status: EventStatus; heading: string; note: string }[] = [
  {
    status: "Upcoming",
    heading: "Upcoming Events",
    note: "Scheduled screenings, hands-on workshops, and campus sessions.",
  },
  {
    status: "Ongoing",
    heading: "Ongoing Activities",
    note: "Active production labs and multi-week club initiatives.",
  },
  {
    status: "Completed",
    heading: "Completed Archive",
    note: "Past screenings and workshops, ordered newest first.",
  },
];

export default function EventsPage() {
  const grouped = getEventsGrouped();

  return (
    <div className="pt-[68px] md:pt-[88px]">
      <div className="editorial-container pt-10 pb-20 md:pt-14 lg:pb-28">
        <PageHeader
          technicalLabel="EVENTS & ARCHIVE"
          title="Screenings, workshops & on-set sessions."
          description="Every CVR TALKIES gathering—from film appreciation discussions to hands-on camera and lighting labs—organized chronologically."
        />

        <div className="space-y-16 lg:space-y-24">
          {GROUP_ORDER.map(({ status, heading, note }) => {
            const items = grouped[status];
            return (
              <section key={status} aria-labelledby={`heading-${status}`}>
                <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                  <div>
                    <TechnicalLabel accent={status !== "Completed"}>
                      {status.toUpperCase()} ·{" "}
                      {String(items.length).padStart(2, "0")}
                    </TechnicalLabel>
                    <h2
                      id={`heading-${status}`}
                      className="type-section-h2 mt-2 text-warm-ivory"
                    >
                      {heading}
                    </h2>
                  </div>
                  <p className="font-sans text-[14px] text-muted-grey">{note}</p>
                </div>

                {items.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {items.map((event) => (
                      <EventCard key={event.id} event={event} />
                    ))}
                  </div>
                ) : (
                  <div className="border border-border-subtle bg-charcoal p-8">
                    <p className="type-body-md text-muted-grey">
                      No {status.toLowerCase()} events are listed right now.
                    </p>
                  </div>
                )}

                <EditorialDivider className="mt-14 lg:mt-16" />
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
