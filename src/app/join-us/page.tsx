import type { Metadata } from "next";
import {
  EditorialLinkButton,
  EditorialTextLink,
} from "@/components/ui/Buttons";
import {
  EditorialDivider,
  TechnicalLabel,
} from "@/components/ui/LabelsAndDividers";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Join Us",
  description: `Become part of CVR TALKIES at ${SITE_CONFIG.institution}—explore cinema, filmmaking, visual storytelling, workshops, and collaborative community.`,
};

const EXPLORE_PILLARS = [
  {
    code: "01",
    title: "Cinema Appreciation",
    description:
      "Watch films closely with peers, dissect narrative choices, and build a sharper visual vocabulary.",
  },
  {
    code: "02",
    title: "Practical Filmmaking",
    description:
      "Learn camera framing, lighting ratios, location sound, and editing timelines from the ground up.",
  },
  {
    code: "03",
    title: "Visual Storytelling",
    description:
      "Turn ideas into shot lists, storyboards, and cohesive short films—no prior gear or experience required.",
  },
  {
    code: "04",
    title: "Creative Collaboration",
    description:
      "Find directors, cinematographers, writers, editors, sound designers, and performers across campus.",
  },
  {
    code: "05",
    title: "Workshops & Activities",
    description:
      "Take part in hands-on lighting labs, rough-cut feedback circles, screenings, and filmmaking challenges.",
  },
  {
    code: "06",
    title: "Community & Growth",
    description:
      "Develop your own creative voice inside a welcoming student community at CVR College of Engineering.",
  },
] as const;

export default function JoinUsPage() {
  const { joinApplicationUrl, joinProcessSummary } = SITE_CONFIG.destinations;

  return (
    <div className="pt-[68px] md:pt-[88px]">
      <div className="editorial-container pt-10 pb-20 md:pt-16 lg:pb-28">
        {/* Expressive Minimalist Editorial Hero */}
        <section className="relative overflow-hidden border border-border-subtle bg-charcoal p-7 md:p-12 lg:p-16">
          <div aria-hidden="true" className="film-grain absolute inset-0" />
          <div className="relative z-10 max-w-4xl">
            <TechnicalLabel accent>
              JOIN CVR TALKIES · {SITE_CONFIG.committeeYear}
            </TechnicalLabel>

            <h1 className="type-display-l mt-5 text-warm-ivory">
              YOUR IDEAS DESERVE THE SCREEN
              <span className="text-cinema-red">.</span>
            </h1>

            <p className="type-body-lg mt-6 max-w-2xl text-film-white">
              You do not need an expensive camera or prior film-set experience
              to belong here. {SITE_CONFIG.brandName} welcomes curious
              beginners, storytellers, technicians, and cinema lovers at{" "}
              {SITE_CONFIG.institution} ready to learn by making.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {joinApplicationUrl ? (
                <EditorialLinkButton
                  href={joinApplicationUrl}
                  external
                  variant="primary"
                >
                  <span>Apply to Join CVR TALKIES</span>
                  <span aria-hidden="true">↗</span>
                </EditorialLinkButton>
              ) : (
                <a
                  href="#membership-destination"
                  className="inline-flex h-12 min-h-[48px] items-center justify-center gap-2.5 rounded-[3px] border border-cinema-red bg-cinema-red px-6 font-sans text-[15px] font-semibold text-white transition-colors duration-200 hover:border-red-hover hover:bg-red-hover"
                >
                  <span>How Membership Works</span>
                  <span aria-hidden="true">↓</span>
                </a>
              )}

              <EditorialLinkButton href="/cinedex" variant="secondary">
                <span>Browse CINEDEX First</span>
                <span aria-hidden="true">→</span>
              </EditorialLinkButton>
            </div>
          </div>
        </section>

        {/* What Students Can Explore */}
        <section className="mt-16 lg:mt-24">
          <div className="mb-10 max-w-2xl">
            <TechnicalLabel>WHAT YOU EXPLORE HERE</TechnicalLabel>
            <h2 className="type-section-h2 mt-3 text-warm-ivory">
              Start where you are. Build with a crew.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EXPLORE_PILLARS.map((item) => (
              <div
                key={item.code}
                className="flex flex-col border border-border-subtle bg-charcoal p-6 md:p-7"
              >
                <TechnicalLabel accent>{item.code}</TechnicalLabel>
                <h3 className="type-h4 mt-3 text-warm-ivory">{item.title}</h3>
                <p className="type-body-md mt-3 text-muted-grey">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <EditorialDivider className="my-16 lg:my-20" />

        {/* Configurable Application Destination */}
        <section
          id="membership-destination"
          className="scroll-mt-28 grid grid-cols-1 gap-8 border border-border-strong bg-cinema-black p-7 md:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-8">
            <TechnicalLabel accent>APPLICATION & INTAKE</TechnicalLabel>
            <h2 className="type-h3 mt-3 text-warm-ivory">
              {joinApplicationUrl
                ? "Official Membership Application Open"
                : "Official Intake Link Configurable"}
            </h2>
            <p className="type-body-md mt-3 text-muted-grey">
              {joinApplicationUrl
                ? "Submit your interest through the verified club intake form linked here. New members are welcomed during campus orientation cycles and open workshop sessions."
                : joinProcessSummary}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
            {joinApplicationUrl ? (
              <EditorialLinkButton
                href={joinApplicationUrl}
                external
                variant="primary"
              >
                <span>Open Intake Form</span>
                <span aria-hidden="true">↗</span>
              </EditorialLinkButton>
            ) : (
              <div className="border border-border-subtle bg-charcoal px-4 py-3 font-mono text-[11px] uppercase tracking-[0.06em] text-film-white">
                Set destinations.joinApplicationUrl in src/data/site.ts
              </div>
            )}

            <EditorialTextLink href="/events">
              See Upcoming Campus Sessions
            </EditorialTextLink>
          </div>
        </section>
      </div>
    </div>
  );
}
