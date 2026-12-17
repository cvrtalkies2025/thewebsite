import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EditorialLinkButton } from "@/components/ui/Buttons";
import {
  CategoryChip,
  EditorialDivider,
  TechnicalLabel,
} from "@/components/ui/LabelsAndDividers";
import { EVENTS_DATA, getEventBySlug } from "@/data/events";

interface EventDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return EVENTS_DATA.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({
  params,
}: EventDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return { title: "Event Not Found" };
  return {
    title: event.title,
    description: event.description,
  };
}

export default async function EventDetailPage({
  params,
}: EventDetailPageProps) {
  const { slug } = await params;
  const event = getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <div className="pt-[68px] md:pt-[88px]">
      <article className="editorial-container pt-8 pb-20 md:pt-12 lg:pb-28">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Events", href: "/events" },
            { label: event.title },
          ]}
        />

        {/* Header Metadata */}
        <header className="max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryChip
              tone={event.status === "Completed" ? "neutral" : "accent"}
            >
              {event.status}
            </CategoryChip>
            <TechnicalLabel>{event.category}</TechnicalLabel>
            {event.isPlaceholderContent ? (
              <CategoryChip tone="subtle">Editable Placeholder</CategoryChip>
            ) : null}
          </div>

          <h1 className="type-h1 mt-5 text-warm-ivory">{event.title}</h1>

          <div className="mt-6 flex flex-wrap gap-x-10 gap-y-3 border-y border-border-subtle py-4 font-mono text-[12px] uppercase tracking-[0.06em]">
            <div>
              <span className="text-muted-grey">DATE: </span>
              <span className="text-warm-ivory">{event.dateDisplay}</span>
            </div>
            {event.venue ? (
              <div>
                <span className="text-muted-grey">VENUE: </span>
                <span className="text-warm-ivory">{event.venue}</span>
              </div>
            ) : null}
          </div>
        </header>

        {/* Featured 16:9 Image */}
        <div className="mt-8 aspect-video w-full overflow-hidden border border-border-subtle bg-charcoal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={event.image.src}
            alt={event.image.alt}
            style={{ objectPosition: event.image.focalPoint ?? "50% 50%" }}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Description & Highlights */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <TechnicalLabel accent>EVENT OVERVIEW</TechnicalLabel>
            {event.fullDescription.map((paragraph, idx) => (
              <p key={idx} className="type-body-lg text-film-white">
                {paragraph}
              </p>
            ))}

            {event.gallery && event.gallery.length > 0 ? (
              <div className="pt-6">
                <TechnicalLabel className="mb-4 block">
                  SESSION PHOTOGRAPHS
                </TechnicalLabel>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {event.gallery.map((photo, idx) => (
                    <div
                      key={idx}
                      className="aspect-video overflow-hidden border border-border-subtle bg-charcoal"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-border-subtle bg-charcoal p-6">
              <TechnicalLabel className="mb-4 block text-warm-ivory">
                SESSION DETAILS
              </TechnicalLabel>

              {event.highlights && event.highlights.length > 0 ? (
                <ul className="space-y-3">
                  {event.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 font-sans text-[14px] leading-relaxed text-muted-grey"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-cinema-red"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              <EditorialDivider className="my-6" />

              {event.registrationUrl ? (
                <EditorialLinkButton
                  href={event.registrationUrl}
                  external
                  className="w-full"
                >
                  <span>{event.registrationLabel ?? "Register for Event"}</span>
                  <span aria-hidden="true">↗</span>
                </EditorialLinkButton>
              ) : (
                <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.06em] text-muted-grey">
                  Registration destination configurable in src/data/events.ts
                  once announced.
                </p>
              )}
            </div>

            <div className="mt-6">
              <Link
                href="/events"
                className="inline-flex items-center gap-2 font-sans text-[14px] font-medium text-muted-grey transition-colors duration-200 hover:text-warm-ivory"
              >
                <span aria-hidden="true">←</span>
                <span>Back to all events</span>
              </Link>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
