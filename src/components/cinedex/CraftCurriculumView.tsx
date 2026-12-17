"use client";

import { useState } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EditorialDivider, TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import type {
  ConceptExample,
  CraftDiscipline,
  ImageAsset,
} from "@/types/content";
import { DetailedBreakdownModal } from "./DetailedBreakdownModal";
import { HorizontalExampleGallery } from "./HorizontalExampleGallery";

interface CraftCurriculumViewProps {
  breadcrumbLabel: string;
  banner: {
    code: string;
    title: string;
    tagline: string;
    description: string;
    image: ImageAsset;
  };
  disciplines: CraftDiscipline[];
}

export function CraftCurriculumView({
  breadcrumbLabel,
  banner,
  disciplines,
}: CraftCurriculumViewProps) {
  const [activeExample, setActiveExample] = useState<ConceptExample | null>(
    null
  );

  return (
    <div>
      <div className="editorial-container pb-20 lg:pb-28">
        {/* A. Full-image hero banner with copy overlaid on the right */}
        <section className="relative left-1/2 h-[100svh] min-h-[520px] w-screen -translate-x-1/2 overflow-hidden border-b border-border-subtle bg-charcoal md:min-h-[580px]">
          <div className="absolute inset-x-0 top-[68px] z-20 px-6 py-6 md:top-[88px] md:px-8 lg:px-10">
            <div className="editorial-container px-0">
              <Breadcrumbs
                items={[
                  { label: "CINEDEX", href: "/cinedex" },
                  { label: breadcrumbLabel },
                ]}
              />
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={banner.image.src}
            alt={banner.image.alt}
            style={{ objectPosition: banner.image.focalPoint ?? "50% 50%" }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-cinema-black/95 via-cinema-black/70 to-transparent"
          />

          <div className="relative z-10 flex min-h-[520px] w-full items-end p-6 md:min-h-[580px] md:p-8 lg:min-h-0 lg:h-full lg:w-[48%] lg:items-center lg:p-10 xl:p-12">
            <div className="ml-auto w-full">
            <TechnicalLabel accent>{banner.code}</TechnicalLabel>
            <h1 className="type-h1 mt-4 text-warm-ivory">{banner.title}</h1>
            <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.06em] text-film-white">
              {banner.tagline}
            </p>
            <p className="type-body-md mt-5 text-muted-grey">
              {banner.description}
            </p>

            {/* Discipline quick index */}
            <div className="mt-7 border-t border-border-subtle pt-5">
              <span className="type-technical block text-muted-grey">
                DISCIPLINES
              </span>
              <ul className="mt-3 flex flex-wrap gap-2">
                {disciplines.map((d) => (
                  <li key={d.id}>
                    <a
                      href={`#${d.id}`}
                      className="inline-flex min-h-[36px] items-center rounded-[3px] border border-border-subtle bg-surface-elevated px-3 font-sans text-[13px] text-film-white transition-colors duration-200 hover:border-cinema-red hover:text-warm-ivory"
                    >
                      {d.code} · {d.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            </div>
          </div>
        </section>

        {/* B. Disciplines & C. Subtopics */}
        <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-24">
          {disciplines.map((discipline) => (
            <section
              key={discipline.id}
              id={discipline.id}
              className="scroll-mt-28"
            >
              <div className="mb-10 max-w-3xl">
                <TechnicalLabel accent>
                  DISCIPLINE {discipline.code}
                </TechnicalLabel>
                <h2 className="type-h2 mt-3 text-warm-ivory">
                  {discipline.title}
                </h2>
                <p className="type-body-lg mt-4 text-muted-grey">
                  {discipline.description}
                </p>
                <EditorialDivider variant="accent" className="mt-6" />
              </div>

              <div className="space-y-14 lg:space-y-16">
                {discipline.subtopics.map((subtopic) => (
                  <div key={subtopic.id}>
                    <div className="mb-6 max-w-2xl">
                      <span className="type-technical text-muted-grey">
                        {subtopic.code}
                      </span>
                      <h3 className="type-h3 mt-2 text-warm-ivory">
                        {subtopic.title}
                      </h3>
                      <p className="type-body-md mt-2 text-muted-grey">
                        {subtopic.description}
                      </p>
                    </div>

                    <HorizontalExampleGallery
                      examples={subtopic.examples}
                      galleryTitle={subtopic.title}
                      onSelectExample={setActiveExample}
                    />
                  </div>
                ))}
              </div>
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
