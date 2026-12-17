import type { Metadata } from "next";
import Link from "next/link";
import { CinedexPanels } from "@/components/cinedex/CinedexPanels";
import { TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import { CINEDEX_CATEGORIES } from "@/data/cinedex";

export const metadata: Metadata = {
  title: "CINEDEX",
  description:
    "CINEDEX is the CVR TALKIES filmmaking knowledge hub: Filmcraft, Film Breakdown, Postcraft, and Resources Room.",
};

export default function CinedexPage() {
  return (
    <div className="pt-[68px] md:pt-[88px]">
      {/* Dedicated CINEDEX Header Strip */}
      <div className="border-b border-border-subtle bg-cinema-black">
        <div className="editorial-container flex flex-wrap items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <TechnicalLabel accent>CINEDEX</TechnicalLabel>
            <span aria-hidden="true" className="text-border-strong">
              /
            </span>
            <h1 className="font-sans text-[14px] font-medium text-warm-ivory">
              Choose a filmmaking discipline
            </h1>
          </div>

          <Link
            href="/"
            className="inline-flex min-h-[36px] items-center gap-2 rounded-[3px] border border-border-subtle px-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-grey transition-colors duration-200 hover:border-border-strong hover:text-warm-ivory"
          >
            <span aria-hidden="true">←</span>
            <span>Return Home</span>
          </Link>
        </div>
      </div>

      {/* Four Split-Screen Panels (Desktop full-height / Tablet 2x2 / Mobile sticky stack) */}
      <section aria-label="CINEDEX Categories" className="pb-12 md:pb-16 lg:pb-0">
        <div className="md:editorial-container lg:max-w-none lg:px-0">
          <CinedexPanels
            categories={CINEDEX_CATEGORIES}
            variant="fullscreen"
          />
        </div>
      </section>
    </div>
  );
}
