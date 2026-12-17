import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EditorialLinkButton } from "@/components/ui/Buttons";
import {
  CategoryChip,
  ClosedTicketBadge,
  EditorialDivider,
  TechnicalLabel,
} from "@/components/ui/LabelsAndDividers";
import { COMPETITIONS_DATA, getCompetitionBySlug } from "@/data/competitions";

interface CompetitionDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COMPETITIONS_DATA.map((comp) => ({ slug: comp.slug }));
}

export async function generateMetadata({
  params,
}: CompetitionDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const comp = getCompetitionBySlug(slug);
  if (!comp) return { title: "Competition Not Found" };
  return {
    title: comp.title,
    description: comp.description,
  };
}

export default async function CompetitionDetailPage({
  params,
}: CompetitionDetailPageProps) {
  const { slug } = await params;
  const comp = getCompetitionBySlug(slug);

  if (!comp) {
    notFound();
  }

  return (
    <div className="pt-[68px] md:pt-[88px]">
      <article className="editorial-container pt-8 pb-20 md:pt-12 lg:pb-28">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Competitions", href: "/competitions" },
            { label: comp.title },
          ]}
        />

        {/* Hero Split: Title & Overview Left, Visual Artwork Right */}
        <header className="grid grid-cols-1 gap-8 border border-border-subtle bg-charcoal lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 md:p-8 lg:col-span-7 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <TechnicalLabel accent>
                  {comp.sequenceNumber} / {comp.category}
                </TechnicalLabel>
                {comp.status === "CLOSED" ? (
                  <ClosedTicketBadge>CLOSED</ClosedTicketBadge>
                ) : (
                  <CategoryChip
                    tone={
                      comp.status === "Open" || comp.status === "Closing Soon"
                        ? "accent"
                        : "neutral"
                    }
                  >
                    {comp.status}
                  </CategoryChip>
                )}
                {comp.isPlaceholderContent ? (
                  <CategoryChip tone="subtle">
                    Editable Placeholder
                  </CategoryChip>
                ) : null}
              </div>

              <h1 className="type-h1 mt-5 text-warm-ivory">{comp.title}</h1>

              <p className="type-body-lg mt-5 text-film-white">
                {comp.description}
              </p>
            </div>

            <div className="mt-8 border-t border-border-subtle pt-6">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="type-technical block text-muted-grey">
                    DEADLINE
                  </span>
                  <span className="mt-1.5 block font-mono text-[13px] text-warm-ivory">
                    {comp.submissionDeadline}
                  </span>
                </div>

                {comp.submissionUrl ? (
                  <EditorialLinkButton href={comp.submissionUrl} external>
                    <span>Submit Entry</span>
                    <span aria-hidden="true">↗</span>
                  </EditorialLinkButton>
                ) : (
                  <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted-grey">
                    Submission destination configurable when open
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="aspect-[4/3] overflow-hidden border-t border-border-subtle bg-surface-elevated lg:col-span-5 lg:aspect-[3/4] lg:border-t-0 lg:border-l">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={comp.artwork.src}
              alt={comp.artwork.alt}
              style={{ objectPosition: comp.artwork.focalPoint ?? "50% 50%" }}
              className="h-full w-full object-cover"
            />
          </div>
        </header>

        {/* Structured Details */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section>
              <TechnicalLabel accent>OVERVIEW</TechnicalLabel>
              <div className="mt-4 space-y-4">
                {comp.overview.map((para, idx) => (
                  <p key={idx} className="type-body-lg text-film-white">
                    {para}
                  </p>
                ))}
              </div>
            </section>

            {comp.theme ? (
              <section className="border-l-2 border-cinema-red pl-5">
                <TechnicalLabel>THEME</TechnicalLabel>
                <p className="type-h4 mt-2 text-warm-ivory">{comp.theme}</p>
              </section>
            ) : null}

            {comp.eligibility && comp.eligibility.length > 0 ? (
              <section>
                <TechnicalLabel>ELIGIBILITY</TechnicalLabel>
                <ul className="mt-4 space-y-3">
                  {comp.eligibility.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-[15px] leading-relaxed text-muted-grey"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-cinema-red"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {comp.rules && comp.rules.length > 0 ? (
              <section>
                <TechnicalLabel>RULES & GUIDELINES</TechnicalLabel>
                <ul className="mt-4 space-y-3">
                  {comp.rules.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-[15px] leading-relaxed text-muted-grey"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-border-strong"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {comp.submissionRequirements &&
            comp.submissionRequirements.length > 0 ? (
              <section>
                <TechnicalLabel>SUBMISSION REQUIREMENTS</TechnicalLabel>
                <ul className="mt-4 space-y-3">
                  {comp.submissionRequirements.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 font-sans text-[15px] leading-relaxed text-muted-grey"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-border-strong"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* Results shown ONLY when verified & published */}
            {comp.resultsPublished &&
            comp.resultsSummary &&
            comp.resultsSummary.length > 0 ? (
              <section
                id="results"
                className="scroll-mt-28 border border-border-strong bg-charcoal p-6 md:p-8"
              >
                <TechnicalLabel accent>PUBLISHED RESULTS</TechnicalLabel>
                <h2 className="type-h3 mt-2 text-warm-ivory">
                  Official Selections & Recognition
                </h2>
                <EditorialDivider className="my-5" />
                <ul className="space-y-4">
                  {comp.resultsSummary.map((res, idx) => (
                    <li
                      key={idx}
                      className="border-b border-border-subtle pb-4 last:border-b-0 last:pb-0"
                    >
                      <span className="type-technical block text-cinema-red">
                        {res.position}
                      </span>
                      <span className="mt-1 block font-display text-[20px] font-semibold text-warm-ivory">
                        {res.entryTitle}
                      </span>
                      {res.note ? (
                        <span className="mt-1 block font-sans text-[14px] text-muted-grey">
                          {res.note}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            {comp.importantDates && comp.importantDates.length > 0 ? (
              <div className="border border-border-subtle bg-charcoal p-6">
                <TechnicalLabel className="mb-4 block text-warm-ivory">
                  IMPORTANT DATES
                </TechnicalLabel>
                <dl className="space-y-4">
                  {comp.importantDates.map((d, idx) => (
                    <div
                      key={idx}
                      className="border-b border-border-subtle pb-3 last:border-b-0 last:pb-0"
                    >
                      <dt className="type-technical text-muted-grey">
                        {d.label}
                      </dt>
                      <dd className="mt-1 font-sans text-[14px] text-warm-ivory">
                        {d.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}

            {comp.prizes && comp.prizes.length > 0 ? (
              <div className="border border-border-subtle bg-charcoal p-6">
                <TechnicalLabel accent className="mb-4 block">
                  RECOGNITION & PRIZES
                </TechnicalLabel>
                <ul className="space-y-2.5">
                  {comp.prizes.map((p, idx) => (
                    <li
                      key={idx}
                      className="font-sans text-[14px] text-film-white"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <Link
              href="/competitions"
              className="inline-flex items-center gap-2 font-sans text-[14px] font-medium text-muted-grey transition-colors duration-200 hover:text-warm-ivory"
            >
              <span aria-hidden="true">←</span>
              <span>Back to all competitions</span>
            </Link>
          </aside>
        </div>
      </article>
    </div>
  );
}
