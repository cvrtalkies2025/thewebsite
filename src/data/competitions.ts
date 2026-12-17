import type { Competition } from "@/types/content";

/**
 * Editable Competitions Registry
 * -----------------------------
 * Do not invent real deadlines, eligibility rules, results, or prizes.
 * Entries below are clearly marked placeholder templates ready to be populated
 * with verified CVR TALKIES competition announcements.
 */
export const COMPETITIONS_DATA: Competition[] = [
  {
    id: "comp-placeholder-01",
    slug: "short-film-showcase-placeholder",
    sequenceNumber: "01",
    category: "Short Film Contest",
    year: "2026–2027",
    title: "CHALANA CHITRAM SHORT FILM CONTEST",
    description:
      "A short film contest celebrating student filmmaking, visual storytelling, and cinematic craft.",
    overview: [
      "This is an editable placeholder competition page designed to present CVR TALKIES flagship filmmaking challenges with clear rules, timeline milestones, and submission guidelines.",
      "No schedules, prizes, or eligibility restrictions have been fabricated here. Update src/data/competitions.ts once the committee finalizes the official rulebook.",
    ],
    theme: "Theme Pending Official Announcement (Editable Placeholder)",
    eligibility: [
      "Placeholder: Configure student eligibility criteria (e.g., department/college ID requirements).",
      "Placeholder: Specify crew size and original work guidelines.",
    ],
    rules: [
      "Placeholder: Runtime limits, aspect ratio, and audio clarity standards to be finalized by the committee.",
      "Placeholder: Music and archival footage licensing requirements.",
    ],
    submissionRequirements: [
      "Placeholder: Export format (e.g., 1080p MP4/H.264), subtitles, and crew credit sheet.",
    ],
    importantDates: [
      { label: "Submission Window", value: "Pending Official Schedule" },
      { label: "Screening & Jury Review", value: "Pending Official Schedule" },
    ],
    submissionDeadline: "12th March",
    entryFee: "150/-",
    status: "CLOSED",
    artwork: {
      src: "/images/competitions/chalan_chitralu.jpeg",
      alt: "Chalana Chitram short film contest poster",
      focalPoint: "50% 35%",
      isPlaceholder: false,
    },
    resultsPublished: false,
    isPlaceholderContent: false,
  },
];

export function getActiveCompetitions(): Competition[] {
  return COMPETITIONS_DATA.filter(
    (comp) =>
      comp.status === "Open" ||
      comp.status === "Closing Soon" ||
      comp.status === "CLOSED"
  );
}

export function getArchivedCompetitions(): Competition[] {
  return COMPETITIONS_DATA.filter(
    (comp) =>
      comp.status === "Submissions Closed" || comp.status === "Completed"
  ).sort((a, b) => b.year.localeCompare(a.year));
}

export function getCompetitionBySlug(slug: string): Competition | undefined {
  return COMPETITIONS_DATA.find((comp) => comp.slug === slug);
}
