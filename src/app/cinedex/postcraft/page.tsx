import type { Metadata } from "next";
import { CraftCurriculumView } from "@/components/cinedex/CraftCurriculumView";
import { POSTCRAFT_BANNER, POSTCRAFT_DISCIPLINES } from "@/data/cinedex";

export const metadata: Metadata = {
  title: "Postcraft — CINEDEX",
  description:
    "Explore post-production craft: editing rhythm, colour grading contrast, sound mixing, invisible VFX, and delivery workflows.",
};

export default function PostcraftPage() {
  return (
    <CraftCurriculumView
      breadcrumbLabel="Postcraft"
      banner={POSTCRAFT_BANNER}
      disciplines={POSTCRAFT_DISCIPLINES}
    />
  );
}
