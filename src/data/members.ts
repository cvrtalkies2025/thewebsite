import type { CommitteeBatch, Member } from "@/types/content";

/**
 * Editable Committee Directory — Academic Year 2026–2027
 * ------------------------------------------------------
 * Do not invent student names, designations, or portraits.
 * Populate these ordered hierarchy slots (1 = highest committee responsibility)
 * with authentic 2026–2027 CVR TALKIES committee member records and portraits.
 */
export const MEMBERS_DATA_2026_2027: Member[] = [
  {
    id: "member-slot-01",
    hierarchyOrder: 1,
    name: "Ricky Raj",
    designation: "PRESIDENT",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/ricky.jpeg",
      alt: "Portrait of Ricky Raj",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-02",
    hierarchyOrder: 2,
    name: "Joshua Joel",
    designation: "VICE PRESIDENT",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/joshua.jpg",
      alt: "Portrait of Joshua Joel",
      focalPoint: "50% 28%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-03",
    hierarchyOrder: 3,
    name: "Saharsha",
    designation: "SECRETARY",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/Saharsha.jpg",
      alt: "Portrait of Saharsha",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-04",
    hierarchyOrder: 4,
    name: "Sri Vatsav",
    designation: "TREASURER",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/vatsav.jpg",
      alt: "Portrait of Sri Vatsav",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-05",
    hierarchyOrder: 5,
    name: "Bhanu Teja",
    designation: "DESIGN LEAD",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/bhanu.jpg",
      alt: "Portrait of Bhanu Teja",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-06",
    hierarchyOrder: 6,
    name: "Prateek",
    designation: "LEAD EDITOR AND VIDEOGRAPHER",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/prateek.jpg",
      alt: "Portrait of Prateek",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-07",
    hierarchyOrder: 7,
    name: "Suhas",
    designation: "SOCIAL MEDIA LEAD",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/suhas.JPG",
      alt: "Portrait of Suhas",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-08",
    hierarchyOrder: 8,
    name: "Navan",
    designation: "CONTENT LEAD",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/navan.png",
      alt: "Portrait of Navan",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-09",
    hierarchyOrder: 9,
    name: "Sathvik",
    designation: "EXECUTIVE LEAD",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/sathvik.jpg",
      alt: "Portrait of Sathvik",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-10",
    hierarchyOrder: 10,
    name: "Muzaffar",
    designation: "EVENT MANAGEMENT LEAD",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/muzaffar.jpeg",
      alt: "Portrait of Muzaffar",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-11",
    hierarchyOrder: 11,
    name: "Maanvika",
    designation: "DOCUMENTATION LEAD",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/maanvika.JPG",
      alt: "Portrait of Maanvika",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "member-slot-12",
    hierarchyOrder: 12,
    name: "Jenisha",
    designation: "DOCUMENTATION CO-LEAD",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/jenisha.jpeg",
      alt: "Portrait of Jenisha",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
];

export const FACULTY_COORDINATORS: Member[] = [
  {
    id: "faculty-stuti-tiwari-sharma",
    hierarchyOrder: 1,
    name: "Dr. Stuti Tiwari Sharma",
    designation: "Faculty Coordinator",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/stuti mam.jpeg",
      alt: "Portrait of Dr. Stuti Tiwari Sharma",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
  {
    id: "faculty-t-raghavendra",
    hierarchyOrder: 2,
    name: "Dr. T. Raghavendra",
    designation: "Faculty Coordinator",
    department: "2026–2027 Committee",
    portrait: {
      src: "/images/members/raghavendra sir.png",
      alt: "Portrait of Dr. T. Raghavendra",
      focalPoint: "50% 25%",
    },
    isPlaceholderContent: false,
  },
];

export function getOrderedCommitteeMembers(
  members: Member[] = MEMBERS_DATA_2026_2027
): Member[] {
  return [...members].sort((a, b) => a.hierarchyOrder - b.hierarchyOrder);
}

/**
 * Historical Committee Archive
 * ----------------------------
 * Add previous or future verified academic year batches here.
 * Do not invent unverified batches, names, designations, or portraits.
 */
export const COMMITTEE_BATCHES: CommitteeBatch[] = [
  {
    academicYear: "2026–2027",
    label: "Current Committee",
    isCurrent: true,
    summary: "",
    members: getOrderedCommitteeMembers(MEMBERS_DATA_2026_2027),
  },
];

export function getOrderedCommitteeBatches(): CommitteeBatch[] {
  return COMMITTEE_BATCHES.map((batch) => ({
    ...batch,
    members: getOrderedCommitteeMembers(batch.members),
  }));
}
