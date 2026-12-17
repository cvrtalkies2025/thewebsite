import {
  ActiveCompetitionCard,
  CompetitionArchiveRow,
} from "@/components/cards/CompetitionCards";
import { EventCard } from "@/components/cards/EventCard";
import { MemberCard } from "@/components/cards/MemberCard";
import {
  EditorialDivider,
  TechnicalLabel,
} from "@/components/ui/LabelsAndDividers";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CINEDEX_CATEGORIES } from "@/data/cinedex";
import {
  getActiveCompetitions,
  getArchivedCompetitions,
} from "@/data/competitions";
import { getSortedEvents } from "@/data/events";
import { FACULTY_COORDINATORS, getOrderedCommitteeMembers } from "@/data/members";
import { SITE_CONFIG } from "@/data/site";
import { CinedexPanels } from "@/components/cinedex/CinedexPanels";
import { MaskedTextReveal } from "@/components/ui/MaskedTextReveal";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export default function HomePage() {
  const allEvents = getSortedEvents();
  const activeCompetitions = getActiveCompetitions();
  const archivedCompetitions = getArchivedCompetitions();
  const committeeMembers = getOrderedCommitteeMembers();

  const heroImage = SITE_CONFIG.assets.heroImage;
  const aboutImage = SITE_CONFIG.assets.aboutImage;

  return (
    <div>
      {/* 1. HOME HERO */}
      <section id="hero" className="relative scroll-mt-28 flex min-h-[92svh] flex-col justify-end overflow-hidden border-b border-border-subtle bg-cinema-black pt-[88px] lg:min-h-[100svh] lg:pt-[112px]">
        {/* Background Documentary Still */}
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroImage.src}
            alt={heroImage.alt}
            style={{ objectPosition: "68% 50%" }}
            className="h-full w-full object-cover md:[object-position:62%_50%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-cinema-black/75 from-0% via-cinema-black/35 via-[38%] to-transparent to-[68%]"
          />
        </div>

        {/* Selective Viewfinder Framing Marks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[96px] bottom-10 hidden lg:block"
        >
          <div className="editorial-container relative h-full">
            <span className="absolute top-0 left-[64px] h-5 w-5 border-t border-l border-film-white/35" />
            <span className="absolute top-0 right-[64px] h-5 w-5 border-t border-r border-film-white/35" />
            <span className="absolute bottom-0 left-[64px] h-5 w-5 border-b border-l border-film-white/35" />
            <span className="absolute bottom-0 right-[64px] h-5 w-5 border-b border-r border-film-white/35" />
          </div>
        </div>

        <div className="editorial-container relative z-10 pb-14 pt-12 md:pb-20 lg:absolute lg:inset-x-0 lg:top-[56%] lg:-translate-y-1/2 lg:pb-0 lg:pt-0">
          <div className="max-w-[640px] md:max-w-[680px] lg:max-w-[620px] xl:max-w-[700px]">
            <p
              className="uppercase leading-[0.86] tracking-[0.01em] text-warm-ivory"
              style={{ fontFamily: "var(--font-big-shoulders)", fontWeight: 900 }}
            >
              <span className="masked-text-reveal block text-[84px] sm:text-[108px] md:text-[132px] lg:text-[150px] xl:text-[164px]">
                CVR
              </span>
              <span
                className="masked-text-reveal block text-[96px] sm:text-[122px] md:text-[148px] lg:text-[162px] xl:text-[176px]"
                style={{ animationDelay: "120ms" }}
              >
                TALKIES
              </span>
            </p>

            <h1 className="relative mt-3 text-warm-ivory md:mt-5 lg:mt-6 xl:mt-8">
              <span
                className="masked-text-reveal block pl-1 text-[44px] leading-[0.86] md:pl-2 md:text-[54px] lg:pl-3 lg:text-[58px] xl:text-[62px]"
                style={{
                  fontFamily: "var(--font-allura)",
                  animationDelay: "240ms",
                }}
              >
                Where Stories
              </span>
              <span
                className="masked-text-reveal mt-0 block pl-4 whitespace-nowrap font-display text-[34px] font-bold leading-[0.86] tracking-[-0.035em] text-warm-ivory sm:text-[42px] md:pl-6 md:text-[52px] lg:pl-8 lg:text-[56px] xl:text-[60px]"
                style={{ animationDelay: "340ms" }}
              >
                FIND THEIR FRAME.
              </span>
            </h1>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-cinema-black via-cinema-black/80 to-transparent"
        />
      </section>

      {/* 2. ABOUT CVR TALKIES SECTION */}
      <section className="section-spacing border-b border-border-subtle">
        <div className="editorial-container">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-6">
              <MaskedTextReveal as="span" className="w-fit">
                <TechnicalLabel>01</TechnicalLabel>
              </MaskedTextReveal>
              <MaskedTextReveal
                as="h2"
                className="type-h1 mt-4 text-warm-ivory"
              >
                About
              </MaskedTextReveal>
              <MaskedTextReveal
                as="p"
                className="type-body-lg mt-5 text-film-white/90"
                style={{ transitionDelay: "80ms" }}
              >
                {SITE_CONFIG.brandName} is the official film club of{" "}
                {SITE_CONFIG.institution}—bringing together student directors,
                cinematographers, writers, editors, and cinephiles who treat
                cinema as both an art form and a discipline.
              </MaskedTextReveal>
              <MaskedTextReveal
                as="p"
                className="type-body-md mt-4 text-muted-grey"
                style={{ transitionDelay: "160ms" }}
              >
                Through curated campus screenings, hands-on production labs,
                filmmaking challenges, and our CINEDEX learning archive, we
                create space for students to watch closely, collaborate across
                crews, and turn ideas into finished films.
              </MaskedTextReveal>
              <EditorialDivider variant="accent" className="mt-8" />
            </div>

            <ScrollReveal className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-border-subtle bg-charcoal">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={aboutImage.src}
                  alt={aboutImage.alt}
                  loading="lazy"
                  style={{
                    objectPosition: aboutImage.focalPoint ?? "50% 35%",
                  }}
                  className="h-full w-full object-cover"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. EVENTS SECTION (All available events: Upcoming -> Ongoing -> Completed newest first) */}
      <section id="events" className="section-spacing scroll-mt-28 border-b border-border-subtle">
        <div className="editorial-container">
          <ScrollReveal>
            <SectionHeader technicalLabel="02" title="Events" />
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {allEvents.map((event, index) => (
              <ScrollReveal
                key={event.id}
                className="h-full"
                delay={(index % 6) * 55}
              >
                <EventCard event={event} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPETITIONS SECTION */}
      <section id="competitions" className="section-spacing scroll-mt-28 border-b border-border-subtle">
        <div className="editorial-container">
          <ScrollReveal>
            <SectionHeader technicalLabel="03" title="Competitions" />
          </ScrollReveal>

          {/* Active Competitions */}
          {activeCompetitions.length > 0 ? (
            <div className="space-y-8">
              {activeCompetitions.map((competition, index) => (
                <ScrollReveal key={competition.id} delay={index * 70}>
                  <ActiveCompetitionCard
                    competition={competition}
                  />
                </ScrollReveal>
              ))}
            </div>
          ) : null}

          {/* Competition Archive */}
          {archivedCompetitions.length > 0 ? (
            <ScrollReveal className="subsection-spacing">
              <div className="mb-4 flex items-center justify-between">
                <TechnicalLabel>COMPETITION ARCHIVE</TechnicalLabel>
                <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted-grey">
                  Archive
                </span>
              </div>
              <EditorialDivider variant="emphasis" />
              <div>
                {archivedCompetitions.map((competition, index) => (
                  <ScrollReveal key={competition.id} delay={(index % 6) * 45}>
                    <CompetitionArchiveRow
                      competition={competition}
                    />
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          ) : null}
        </div>
      </section>

      {/* 5. CINEDEX SECTION */}
      <section id="cinedex" className="section-spacing scroll-mt-28 border-b border-border-subtle">
        <ScrollReveal className="editorial-container">
          <SectionHeader technicalLabel="04" title="CINEDEX" />
        </ScrollReveal>

        <ScrollReveal className="md:editorial-container">
          <CinedexPanels categories={CINEDEX_CATEGORIES} variant="homepage" />
        </ScrollReveal>
      </section>

      {/* 6. MEMBERS SECTION (Complete 2026–2027 Committee) */}
      <section id="members" className="section-spacing scroll-mt-28 border-b border-border-subtle">
        <div className="editorial-container">
          <ScrollReveal>
            <SectionHeader technicalLabel="05" title="Members" />
          </ScrollReveal>

          {/* Faculty Coordinators */}
          <ScrollReveal className="mt-10 mb-10">
            <h3 className="type-h3 mb-6 text-left text-warm-ivory">
              Faculty Coordinators
            </h3>
            <div className="mx-auto grid w-full grid-cols-2 gap-4 md:max-w-[50%] md:gap-6">
              {FACULTY_COORDINATORS.map((faculty, index) => (
                <ScrollReveal
                  key={faculty.id}
                  className="h-full"
                  delay={index * 70}
                >
                  <MemberCard member={faculty} />
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          {/* Academic Year Label Above Grid */}
          <ScrollReveal className="mt-10 flex items-center justify-between border-b border-border-subtle pb-4">
            <TechnicalLabel className="text-warm-ivory">
              ACADEMIC YEAR · {SITE_CONFIG.committeeYear}
            </TechnicalLabel>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-grey">
              {committeeMembers.length} MEMBERS
            </span>
          </ScrollReveal>

          {/* Complete Committee Grid: 4 cols desktop, 3 cols tablet, 2 cols mobile */}
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {committeeMembers.map((member, index) => (
              <ScrollReveal
                key={member.id}
                className="h-full"
                delay={(index % 8) * 40}
              >
                <MemberCard member={member} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. JOIN US SECTION */}
      <section id="join-us" className="section-spacing scroll-mt-28">
        <div className="editorial-container">
          <div className="relative py-2 md:py-4">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <ScrollReveal className="lg:col-span-8">
                <TechnicalLabel accent>06</TechnicalLabel>
                <h2 className="type-h1 mt-4 text-warm-ivory">
                  Join Us
                </h2>
                <div
                  aria-hidden="true"
                  className="mt-4 h-px w-24 bg-cinema-red"
                />
                <p className="type-body-lg mt-5 max-w-2xl text-muted-grey">
                  Whether you are picking up a camera for the first time,
                  exploring screenwriting, editing timelines, or simply love
                  unpacking cinema with peers—there is a place for you inside{" "}
                  {SITE_CONFIG.brandName}.
                </p>
              </ScrollReveal>

              <ScrollReveal
                className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end"
                delay={100}
              >
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Membership intake is currently closed"
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 border border-cinema-red/50 bg-cinema-red/40 px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-warm-ivory/70 opacity-70"
                >
                  <span>Join CVR TALKIES</span>
                  <span aria-hidden="true">→</span>
                </button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
