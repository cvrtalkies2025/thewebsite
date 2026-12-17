import type { ClubEvent, EventStatus } from "@/types/content";

/**
 * Editable Events Registry
 * ------------------------
 * Replace placeholder entries with official CVR TALKIES screenings, workshops,
 * and campus sessions. Events automatically sort by:
 * 1. Upcoming -> 2. Ongoing -> 3. Completed (Completed sorted newest first by `sortDate`).
 */
export const EVENTS_DATA: ClubEvent[] = [
  {
    id: "evt-cvr-70mm",
    slug: "cvr-70mm",
    title: "CVR 70MM",
    category: "Screening",
    status: "Completed",
    dateDisplay: "14th March 2026",
    registrationDeadline: "14th March 2026",
    mode: "Offline",
    sortDate: "2026-03-14",
    venue: "203CM",
    description:
      "Join us for an exclusive screening of short films shot on 70MM film, showcasing the unique aesthetic and storytelling potential of this classic format.",
    fullDescription: [
      "Experience the richness and depth of 70MM cinematography in this special screening event. The selected short films demonstrate the stunning visual capabilities and immersive quality of 70MM film, offering a feast for the eyes and ears.",
      "Following the screening, engage in a discussion about the artistic and technical aspects of the films, and the distinctive characteristics of 70MM filmmaking.",
    ],
    image: {
      src: "/images/events/cvr_70mm.jpeg",
      alt: "CVR 70MM event poster",
      focalPoint: "50% 35%",
      isPlaceholder: true,
    },
    gallery: [
      {
        src: "/images/banner-filmcraft.svg",
        alt: "Camera assistant preparing a cinema lens setup on tripod",
        focalPoint: "50% 50%",
        isPlaceholder: true,
      },
    ],
    highlights: [
      "Experience the unique aesthetic of 70MM cinematography",
      "Engage in a discussion about the art and technique of 70MM filmmaking",
      "Network with fellow film enthusiasts and creators",
    ],
    isPlaceholderContent: true,
  },
  {
    id: "evt-supermen-of-malegaon",
    slug: "supermen-of-malegaon-screening",
    title: "Supermen of Malegaon",
    category: "Short Film Screening",
    status: "Completed",
    dateDisplay: "28–29 November 2025",
    registrationDeadline: "Registration Closed",
    mode: "Online",
    sortDate: "2025-11-29",
    venue: "Online",
    description:
      "A screening of the documentary Supermen of Malegaon, exploring grassroots filmmaking and the passion behind community cinema.",
    fullDescription: [
      "CVR TALKIES presented an online screening of Supermen of Malegaon followed by a community discussion on independent filmmaking.",
    ],
    image: {
      src: "/images/events/supermen.png",
      alt: "Supermen of Malegaon short film screening poster",
      focalPoint: "50% 35%",
      isPlaceholder: false,
    },
    highlights: [
      "Online short film screening",
      "Community cinema and independent filmmaking",
    ],
    isPlaceholderContent: false,
  },
  {
    id: "evt-teachers-lounge",
    slug: "teachers-lounge-screening",
    title: "Teacher's Lounge",
    category: "Short Film Screening",
    status: "Completed",
    dateDisplay: "12–13 September 2025",
    registrationDeadline: "11th September 2025",
    mode: "Offline",
    sortDate: "2025-09-13",
    venue: "415 FB",
    description:
      "A short film screening presented as part of the CVR TALKIES film programme.",
    fullDescription: [
      "CVR TALKIES hosted Teacher's Lounge as a campus short film screening for students and film enthusiasts.",
    ],
    image: {
      src: "/images/events/teachers-lounge.png",
      alt: "Teacher's Lounge short film screening poster",
      focalPoint: "50% 35%",
      isPlaceholder: false,
    },
    highlights: [
      "Short film screening",
      "Campus film discussion",
    ],
    isPlaceholderContent: false,
  },
  {
    id: "evt-arrival-screening",
    slug: "arrival-movie-screening",
    title: "Arrival",
    category: "Movie Screening",
    status: "Completed",
    dateDisplay: "5 August 2025",
    registrationDeadline: "Registration Closed",
    mode: "Offline",
    sortDate: "2025-08-05",
    venue: "409 PG",
    description:
      "A campus movie screening of Arrival presented by CVR TALKIES.",
    fullDescription: [
      "CVR TALKIES hosted an Arrival movie screening for students at 409 PG.",
    ],
    image: {
      src: "/images/events/arrival-invitation.png",
      alt: "Arrival movie screening invitation",
      focalPoint: "50% 35%",
      isPlaceholder: false,
    },
    highlights: [
      "Movie screening",
      "Campus film discussion",
    ],
    isPlaceholderContent: false,
  },
];

const STATUS_PRIORITY: Record<EventStatus, number> = {
  Upcoming: 0,
  Ongoing: 1,
  Completed: 2,
};

export function getSortedEvents(events: ClubEvent[] = EVENTS_DATA): ClubEvent[] {
  return [...events].sort((a, b) => {
    const dateDiff = b.sortDate.localeCompare(a.sortDate);
    if (dateDiff !== 0) return dateDiff;

    const statusDiff = STATUS_PRIORITY[a.status] - STATUS_PRIORITY[b.status];
    return statusDiff;
  });
}

export function getEventsGrouped(events: ClubEvent[] = EVENTS_DATA) {
  const sorted = getSortedEvents(events);
  return {
    Upcoming: sorted.filter((e) => e.status === "Upcoming"),
    Ongoing: sorted.filter((e) => e.status === "Ongoing"),
    Completed: sorted.filter((e) => e.status === "Completed"),
  };
}

export function getEventBySlug(slug: string): ClubEvent | undefined {
  return EVENTS_DATA.find((event) => event.slug === slug);
}
