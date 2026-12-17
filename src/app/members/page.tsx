import type { Metadata } from "next";
import { MembersArchiveView } from "@/components/members/MembersArchiveView";
import { EditorialDivider, TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import { getOrderedCommitteeBatches } from "@/data/members";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Members Archive",
  description: `Explore the ${SITE_CONFIG.committeeYear} and archived student committees behind CVR TALKIES at ${SITE_CONFIG.institution}.`,
};

export default function MembersPage() {
  const batches = getOrderedCommitteeBatches();

  return (
    <div className="pt-[68px] md:pt-[88px]">
      <div className="editorial-container pt-10 pb-20 md:pt-14 lg:pb-28">
        <header className="mb-12 max-w-3xl lg:mb-16">
          <TechnicalLabel accent>
            COMMITTEE ARCHIVE · {SITE_CONFIG.brandName}
          </TechnicalLabel>
          <h1 className="type-h1 mt-4 text-warm-ivory">
            THE PEOPLE BEHIND THE FRAME.
          </h1>
          <EditorialDivider variant="accent" className="mt-8" />
        </header>

        <MembersArchiveView batches={batches} />
      </div>
    </div>
  );
}
