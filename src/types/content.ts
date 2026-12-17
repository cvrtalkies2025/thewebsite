export type ImageAsset = {
  src: string;
  alt: string;
  focalPoint?: string;
  isPlaceholder?: boolean;
  placeholderNote?: string;
};

export type EventStatus = "Upcoming" | "Ongoing" | "Completed";

export interface ClubEvent {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: EventStatus;
  dateDisplay: string;
  registrationDeadline?: string;
  mode?: "Online" | "Offline" | "Hybrid";
  sortDate: string; // ISO YYYY-MM-DD for deterministic newest-first sorting
  venue?: string;
  description: string;
  fullDescription: string[];
  image: ImageAsset;
  gallery?: ImageAsset[];
  highlights?: string[];
  registrationUrl?: string;
  registrationLabel?: string;
  isPlaceholderContent: boolean;
}

export type CompetitionStatus =
  | "Open"
  | "Closing Soon"
  | "CLOSED"
  | "Submissions Closed"
  | "Completed";

export interface Competition {
  id: string;
  slug: string;
  sequenceNumber: string; // e.g., "01"
  category: string;
  year: string;
  title: string;
  description: string;
  overview: string[];
  theme?: string;
  eligibility?: string[];
  rules?: string[];
  submissionRequirements?: string[];
  importantDates?: { label: string; value: string }[];
  prizes?: string[];
  submissionDeadline: string;
  entryFee?: string;
  status: CompetitionStatus;
  artwork: ImageAsset;
  submissionUrl?: string;
  resultsPublished: boolean;
  resultsSummary?: {
    position: string;
    entryTitle: string;
    note?: string;
  }[];
  isPlaceholderContent: boolean;
}

export interface Member {
  id: string;
  hierarchyOrder: number;
  name: string;
  designation: string;
  department?: string;
  portrait?: ImageAsset;
  isPlaceholderContent: boolean;
}

export interface CommitteeBatch {
  academicYear: string;
  label: string;
  isCurrent?: boolean;
  summary: string;
  members: Member[];
}

export interface ConceptExample {
  id: string;
  code: string; // e.g., "01 / CINEMATOGRAPHY"
  category: string;
  title: string;
  shortDescription: string;
  image: ImageAsset;
  modal: {
    introduction: string;
    understanding: string;
    inSceneUsage: string;
    technicalNotes?: string[];
    references?: {
      label: string;
      caption: string;
      image: ImageAsset;
    }[];
  };
}

export interface CraftSubtopic {
  id: string;
  code: string;
  title: string;
  description: string;
  examples: ConceptExample[];
}

export interface CraftDiscipline {
  id: string;
  code: string;
  title: string;
  description: string;
  subtopics: CraftSubtopic[];
}

export interface BreakdownSection {
  id: string;
  code: string;
  title: string;
  explanation: string;
  examples: ConceptExample[];
}

export interface BreakdownFilm {
  id: string;
  title: string;
  metadata: string;
  introduction: string;
  posterImage: ImageAsset;
  isPlaceholderContent: boolean;
  sections: BreakdownSection[];
}

export type ResourceCategory =
  | "Tools & Software"
  | "Learning Platforms"
  | "Templates & Assets"
  | "Books & References"
  | "Creative Inspiration";

export interface ResourceItem {
  id: string;
  title: string;
  category: ResourceCategory;
  resourceType: string;
  description: string;
  image: ImageAsset;
  href?: string;
  isDownload?: boolean;
  downloadFilename?: string;
  internalDetail?: {
    overview: string[];
    howToUse: string[];
  };
  isPlaceholderUrl?: boolean;
}

export interface CinedexCategoryItem {
  id: string;
  code: string;
  title: string;
  slug: string;
  href: string;
  description: string;
  image: ImageAsset;
}
