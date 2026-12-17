import type { Metadata } from "next";
import { CraftCurriculumView } from "@/components/cinedex/CraftCurriculumView";
import { FILMCRAFT_BANNER, FILMCRAFT_DISCIPLINES } from "@/data/cinedex";

export const metadata: Metadata = {
  title: "Filmcraft — CINEDEX",
  description:
    "Learn practical production craft—camera angles, lighting contrast, camera movement, direction, and production sound.",
};

export default function FilmcraftPage() {
  return (
    <CraftCurriculumView
      breadcrumbLabel="Filmcraft"
      banner={FILMCRAFT_BANNER}
      disciplines={FILMCRAFT_DISCIPLINES}
    />
  );
}
