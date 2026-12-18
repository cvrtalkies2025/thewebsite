import type { ImageAsset } from "@/types/content";

export interface NavItem {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: "CVR TALKIES",
  institution: "CVR College of Engineering",
  location: "Telangana, India",
  conceptTagline: "THE ART OF SEEING. THE CRAFT OF CREATING.",
  footerClosingStatement: "THE FRAME IS JUST THE BEGINNING.",
  copyrightLine: "© 2026 CVR TALKIES. ALL RIGHTS RESERVED.",
  copyrightSubline: "THE FILM CLUB OF CVR COLLEGE OF ENGINEERING.",
  committeeYear: "2026–2027",

  /**
   * Brand Assets — Replace `logoSrc` with the supplied club logo path
   * (e.g. "/images/logo.png") once added to `public/images/`.
   * When `null`, an editorial typographic emblem renders without inventing a fake logo.
   */
  assets: {
    logoSrc: "/images/photos/logotalkies.png",
    logoAlt: "CVR TALKIES Official Emblem",
    heroImage: {
      src: "/images/ctk2.jpg",
      alt: "Film clapperboard on a film set with warm blue and amber lights",
      focalPoint: "50% 50%",
      isPlaceholder: false,
    } satisfies ImageAsset,
    footerClosingImage: {
      src: "/images/footer_chariot.png",
      alt: "Wide golden-hour cinematic chariot silhouette across an open horizon",
      focalPoint: "50% 55%",
      isPlaceholder: false,
    } satisfies ImageAsset,
    aboutImage: {
      src: "/images/event-workshop.jpg",
      alt: "CVR TALKIES members collaborating around lighting and camera equipment during a campus filmmaking session",
      focalPoint: "50% 35%",
      isPlaceholder: true,
      placeholderNote:
        "Editable placeholder landscape image for the About CVR TALKIES section — replace with an authentic club, screening, or production photograph.",
    } satisfies ImageAsset,
  },

  /**
   * External Destinations & Contact — Leave as `null` until verified club URLs are supplied.
   * Nothing is fabricated. Setting a valid URL immediately activates the corresponding link.
   */
  destinations: {
    instagramUrl: "https://www.instagram.com/cvr_talkies/",
    youtubeUrl: null as string | null,
    officialEmail: "cvrtalkies2025@gmail.com",
    joinApplicationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLScwuosqu5U-jZ0P73_DXkwyPuvJuzCmhHyBj7OFyT7ftgziIQ/viewform",
    joinProcessSummary:
      "Campus induction announcements and membership intake links are published by the 2026–2027 committee at CVR College of Engineering. Configure `joinApplicationUrl` in src/data/site.ts when the intake form is live.",
  },
} as const;

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#hero" },
  { label: "Events", href: "/#events" },
  { label: "Competitions", href: "/#competitions" },
  { label: "CINEDEX", href: "/#cinedex" },
  { label: "Members", href: "/#members" },
];

export const BRAND_PILLARS = [
  {
    code: "01",
    title: "CINEMA",
    description:
      "Appreciation, close observation, narrative language, and shared film culture.",
  },
  {
    code: "02",
    title: "COMMUNITY",
    description:
      "Peer collaboration, screenings, workshops, and a crew to build stories with.",
  },
  {
    code: "03",
    title: "CRAFT",
    description:
      "Practical cinematography, direction, editing, sound, and disciplined creative growth.",
  },
] as const;
