import type { Metadata } from "next";
import {
  ActiveCompetitionCard,
  CompetitionArchiveRow,
} from "@/components/cards/CompetitionCards";
import { EditorialDivider, TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import { PageHeader } from "@/components/ui/SectionHeader";
import {
  getActiveCompetitions,
  getArchivedCompetitions,
} from "@/data/competitions";

export const metadata: Metadata = {
  title: "Competitions",
  description:
    "Active student filmmaking competitions and the chronological archive of past challenges hosted by CVR TALKIES.",
};

export default function CompetitionsPage() {
  const activeCompetitions = getActiveCompetitions();
  const archivedCompetitions = getArchivedCompetitions();

  return (
    <div className="pt-[68px] md:pt-[88px]">
      <div className="editorial-container pt-10 pb-20 md:pt-14 lg:pb-28">
        <PageHeader
          technicalLabel="COMPETITIONS"
          title="Filmmaking challenges & showcases."
          description="Prompts designed to push visual storytelling, collaboration, and craft under clear creative constraints."
        />

        {/* Active Competitions */}
        <section aria-labelledby="active-competitions-heading">
          <div className="mb-8">
            <TechnicalLabel accent>CURRENT CYCLE</TechnicalLabel>
            <h2
              id="active-competitions-heading"
              className="type-section-h2 mt-2 text-warm-ivory"
            >
              Active Competitions
            </h2>
          </div>

          {activeCompetitions.length > 0 ? (
            <div className="space-y-8">
              {activeCompetitions.map((competition) => (
                <ActiveCompetitionCard
                  key={competition.id}
                  competition={competition}
                />
              ))}
            </div>
          ) : (
            <div className="border border-border-subtle bg-charcoal p-8">
              <p className="type-body-md text-muted-grey">
                No active competitions are currently open. Check the archive
                below or watch Events for upcoming announcements.
              </p>
            </div>
          )}
        </section>

        {/* Competition Archive */}
        <section
          aria-labelledby="archive-competitions-heading"
          className="mt-16 lg:mt-24"
        >
          <div className="mb-6">
            <TechnicalLabel>CHRONOLOGICAL ARCHIVE</TechnicalLabel>
            <h2
              id="archive-competitions-heading"
              className="type-section-h2 mt-2 text-warm-ivory"
            >
              Competition Archive
            </h2>
          </div>

          <EditorialDivider variant="emphasis" />

          {archivedCompetitions.length > 0 ? (
            <div>
              {archivedCompetitions.map((competition) => (
                <CompetitionArchiveRow
                  key={competition.id}
                  competition={competition}
                />
              ))}
            </div>
          ) : (
            <p className="type-body-md py-8 text-muted-grey">
              No archived competitions recorded yet.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
