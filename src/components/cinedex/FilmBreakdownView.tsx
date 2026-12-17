"use client";

import { useState } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  CategoryChip,
  EditorialDivider,
  TechnicalLabel,
} from "@/components/ui/LabelsAndDividers";
import type { BreakdownFilm, ConceptExample } from "@/types/content";
import { DetailedBreakdownModal } from "./DetailedBreakdownModal";
import { HorizontalExampleGallery } from "./HorizontalExampleGallery";

interface FilmBreakdownViewProps {
  film: BreakdownFilm;
}

export function FilmBreakdownView({ film }: FilmBreakdownViewProps) {
  const [activeExample, setActiveExample] = useState<ConceptExample | null>(
    null
  );

  return (
    <div>
      <div className="editorial-container pb-20 lg:pb-28">
        {/* A. Full-image film hero with copy overlaid on the right */}
        <section className="relative left-1/2 h-[100svh] min-h-[520px] w-screen -translate-x-1/2 overflow-hidden border-b border-border-subtle bg-charcoal md:min-h-[580px]">
          <div className="absolute inset-x-0 top-[68px] z-20 px-6 py-6 md:top-[88px] md:px-8 lg:px-10">
            <div className="editorial-container px-0">
              <Breadcrumbs
                items={[
                  { label: "CINEDEX", href: "/cinedex" },
                  { label: "Film Breakdown" },
                ]}
              />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={film.posterImage.src}
            alt={film.posterImage.alt}
            style={{
              objectPosition: film.posterImage.focalPoint ?? "50% 50%",
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-cinema-black/95 via-cinema-black/70 to-transparent"
          />

          <div className="relative z-10 flex min-h-[520px] w-full items-end p-6 md:min-h-[580px] md:p-8 lg:min-h-0 lg:h-full lg:w-[48%] lg:items-center lg:p-10 xl:p-12">
            <div className="w-full">
            <div className="flex flex-wrap items-center gap-3">
              <TechnicalLabel accent>CINEDEX / 02</TechnicalLabel>
              {film.isPlaceholderContent ? (
                <CategoryChip tone="subtle">Editable Study</CategoryChip>
              ) : null}
            </div>

            <h1 className="type-h2 mt-4 text-warm-ivory">{film.title}</h1>

            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.06em] text-muted-grey">
              {film.metadata}
            </p>

            <p className="type-body-md mt-5 text-film-white">
              {film.introduction}
            </p>

            <div className="mt-7">
              <a
                href={`#${film.sections[0]?.id ?? "breakdown-sections"}`}
                className="group inline-flex h-12 min-h-[48px] items-center justify-center gap-2.5 rounded-[3px] border border-cinema-red bg-cinema-red px-6 font-sans text-[15px] font-semibold text-white transition-colors duration-200 hover:border-red-hover hover:bg-red-hover"
              >
                <span>Explore Breakdown</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
            </div>
          </div>
        </section>

        {/* B. Concept Sections */}
        <div
          id="breakdown-sections"
          className="mt-16 space-y-16 lg:mt-24 lg:space-y-20"
        >
          {film.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-28"
            >
              <div className="mb-8 max-w-3xl">
                <TechnicalLabel accent>SECTION {section.code}</TechnicalLabel>
                <h2 className="type-h2 mt-2.5 text-warm-ivory">
                  {section.title}
                </h2>
                <p className="type-body-lg mt-3 text-muted-grey">
                  {section.explanation}
                </p>
                <EditorialDivider variant="accent" className="mt-5" />
              </div>

              <HorizontalExampleGallery
                examples={section.examples}
                galleryTitle={section.title}
                onSelectExample={setActiveExample}
              />
            </section>
          ))}
        </div>
      </div>

      {/* Shared Detailed Breakdown Modal */}
      <DetailedBreakdownModal
        example={activeExample}
        onClose={() => setActiveExample(null)}
      />
    </div>
  );
}
