import type { Metadata } from "next";
import { FilmBreakdownView } from "@/components/cinedex/FilmBreakdownView";
import { FILM_BREAKDOWN_DATA } from "@/data/cinedex";

export const metadata: Metadata = {
  title: "Film Breakdown — CINEDEX",
  description:
    "Frame-by-frame visual breakdowns examining cinematography, framing, lighting, camera movement, editing, and sound design.",
};

export default function FilmBreakdownPage() {
  return <FilmBreakdownView film={FILM_BREAKDOWN_DATA} />;
}
