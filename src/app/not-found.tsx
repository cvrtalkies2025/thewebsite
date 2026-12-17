import { EditorialLinkButton } from "@/components/ui/Buttons";
import { TechnicalLabel } from "@/components/ui/LabelsAndDividers";

export default function NotFound() {
  return (
    <div className="pt-[68px] md:pt-[88px]">
      <div className="editorial-container flex min-h-[65vh] flex-col items-start justify-center py-20">
        <TechnicalLabel accent>404 · MISSING REEL</TechnicalLabel>
        <h1 className="type-display-l mt-4 text-warm-ivory">
          FRAME NOT FOUND.
        </h1>
        <p className="type-body-lg mt-4 max-w-xl text-muted-grey">
          The page or archive record you requested is unavailable. Return to the
          main program or open CINEDEX.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <EditorialLinkButton href="/" variant="primary">
            <span>Return Home</span>
            <span aria-hidden="true">→</span>
          </EditorialLinkButton>
          <EditorialLinkButton href="/cinedex" variant="secondary">
            <span>Open CINEDEX</span>
          </EditorialLinkButton>
        </div>
      </div>
    </div>
  );
}
