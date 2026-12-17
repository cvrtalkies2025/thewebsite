"use client";

import { useState } from "react";
import { MemberCard } from "@/components/cards/MemberCard";
import { TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import type { CommitteeBatch } from "@/types/content";
import { FACULTY_COORDINATORS } from "@/data/members";

interface MembersArchiveViewProps {
  batches: CommitteeBatch[];
}

export function MembersArchiveView({ batches }: MembersArchiveViewProps) {
  const [selectedYear, setSelectedYear] = useState<string>(
    batches[0]?.academicYear ?? "all"
  );

  const visibleBatches =
    selectedYear === "all"
      ? batches
      : batches.filter((batch) => batch.academicYear === selectedYear);

  return (
    <div>
      {/* Academic Year Selector */}
      <nav
        aria-label="Committee academic year batches"
        className="mb-10 flex flex-wrap items-center gap-3 border-b border-border-subtle pb-6"
      >
        <button
          type="button"
          onClick={() => setSelectedYear("all")}
          aria-pressed={selectedYear === "all"}
          className={`border px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors duration-200 ${
            selectedYear === "all"
              ? "border-cinema-red bg-cinema-red text-warm-ivory"
              : "border-border-subtle bg-charcoal text-muted-grey hover:border-border-strong hover:text-warm-ivory"
          }`}
        >
          All Batches ({batches.length})
        </button>

        {batches.map((batch) => {
          const isSelected = selectedYear === batch.academicYear;
          return (
            <button
              key={batch.academicYear}
              type="button"
              onClick={() => setSelectedYear(batch.academicYear)}
              aria-pressed={isSelected}
              className={`border px-4 py-2 font-mono text-[12px] uppercase tracking-[0.08em] transition-colors duration-200 ${
                isSelected
                  ? "border-cinema-red bg-cinema-red text-warm-ivory"
                  : "border-border-subtle bg-charcoal text-muted-grey hover:border-border-strong hover:text-warm-ivory"
              }`}
            >
              {batch.academicYear}
              {batch.isCurrent ? " · CURRENT" : ""}
            </button>
          );
        })}
      </nav>

      {/* Batch Sections */}
      <div className="space-y-16">
        {visibleBatches.map((batch) => (
          <section
            key={batch.academicYear}
            aria-label={`${batch.academicYear} Committee Members`}
          >
            {batch.isCurrent && (
              <div className="mb-10">
                <div className="mb-6 text-left">
                  <h3 className="type-h3 text-warm-ivory">
                    Faculty Coordinators
                  </h3>
                </div>

                <div className="mx-auto grid w-full grid-cols-2 gap-4 md:max-w-[50%] md:gap-6">
                  {FACULTY_COORDINATORS.map((faculty) => (
                    <MemberCard key={faculty.id} member={faculty} />
                  ))}
                </div>
              </div>
            )}

            <div className="mb-8 flex flex-col gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <TechnicalLabel accent={batch.isCurrent}>
                  {batch.label.toUpperCase()}
                </TechnicalLabel>
                <h2 className="type-h2 mt-2 text-warm-ivory">
                  {batch.academicYear}
                </h2>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-grey">
                {batch.members.length} MEMBERS
              </span>
            </div>

            {/* 4 cols desktop, 3 cols tablet, 2 cols mobile */}
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
              {batch.members.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
