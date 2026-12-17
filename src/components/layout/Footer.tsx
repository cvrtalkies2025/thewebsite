import { EditorialDivider, TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import { MAIN_NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import Link from "next/link";

export function Footer() {
  const { instagramUrl, youtubeUrl, officialEmail } = SITE_CONFIG.destinations;
  const closingImage = SITE_CONFIG.assets.footerClosingImage;

  return (
    <footer className="border-t border-border-subtle bg-cinema-black pt-16 md:pt-20">
      {/* Zone B: Cinematic Closing Image (Logo separated cleanly above it) */}
      <ScrollReveal className="editorial-container">
        <div className="relative aspect-[16/9] max-h-[440px] w-full overflow-hidden border border-border-subtle bg-charcoal md:aspect-[21/9]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={closingImage.src}
            alt={closingImage.alt}
            loading="lazy"
            style={{ objectPosition: closingImage.focalPoint ?? "50% 50%" }}
            className="h-full w-full object-cover brightness-[0.58] contrast-[1.06]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-cinema-black/85 via-cinema-black/35 to-cinema-black/55"
          />
          <div aria-hidden="true" className="film-grain absolute inset-0" />

          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <p className="font-display text-[26px] font-bold leading-[1.06] tracking-[-0.025em] text-warm-ivory md:text-[38px] lg:text-[48px]">
              {SITE_CONFIG.footerClosingStatement}
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* Zone C: Three Editorial Columns */}
      <div className="editorial-container pt-14 pb-12 md:pt-16">
        <div className="grid grid-cols-1 divide-y divide-border-subtle md:grid-cols-3 md:gap-10 md:divide-y-0">
          {/* Column 1: EXPLORE */}
          <ScrollReveal className="pb-8 md:pb-0">
            <TechnicalLabel className="mb-5 text-film-white">
              EXPLORE
            </TechnicalLabel>
            <ul className="flex flex-col gap-3.5">
              {MAIN_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-2 font-sans text-[14px] text-muted-grey transition-colors duration-200 hover:text-film-white"
                  >
                    <span className="editorial-link-underline">
                      {item.label}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Column 2: CONNECT */}
          <ScrollReveal className="py-8 md:py-0" delay={80}>
            <TechnicalLabel className="mb-5 text-film-white">
              CONNECT
            </TechnicalLabel>
            <ul className="flex flex-col gap-3.5">
              <li>
                {instagramUrl ? (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-sans text-[14px] text-muted-grey transition-colors duration-200 hover:text-film-white"
                  >
                    <span className="editorial-link-underline">Instagram</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[1px]"
                    >
                      ↗
                    </span>
                  </a>
                ) : (
                  <span className="inline-flex flex-col gap-0.5 font-sans text-[14px] text-muted-grey">
                    <span>Instagram</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-text-disabled">
                      Official link configurable in site.ts
                    </span>
                  </span>
                )}
              </li>

              {youtubeUrl ? (
                <li>
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 font-sans text-[14px] text-muted-grey transition-colors duration-200 hover:text-film-white"
                  >
                    <span className="editorial-link-underline">YouTube</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[1px]"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ) : null}

              {officialEmail ? (
                <li>
                  <a
                    href={`mailto:${officialEmail}`}
                    className="group inline-flex items-center gap-2 font-sans text-[14px] text-muted-grey transition-colors duration-200 hover:text-film-white"
                  >
                    <span className="editorial-link-underline">
                      {officialEmail}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-[3px] group-hover:-translate-y-[1px]"
                    >
                      ↗
                    </span>
                  </a>
                </li>
              ) : null}
            </ul>
          </ScrollReveal>

          {/* Column 3: JOIN US */}
          <ScrollReveal className="pt-8 md:pt-0" delay={160}>
            <ul className="flex flex-col gap-3.5">
              <li>
                <Link
                  href="/#join-us"
                  className="group inline-flex items-center gap-2 font-sans text-[14px] text-muted-grey transition-colors duration-200 hover:text-film-white"
                >
                  <span className="editorial-link-underline">Join Us</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]"
                  >
                    →
                  </span>
                </Link>
              </li>
            </ul>
          </ScrollReveal>
        </div>

        <EditorialDivider className="mt-12 mb-6" />

        <ScrollReveal className="flex flex-col gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-grey md:flex-row md:items-center md:justify-between">
          <p>{SITE_CONFIG.copyrightLine}</p>
          <p>{SITE_CONFIG.copyrightSubline}</p>
        </ScrollReveal>
      </div>
    </footer>
  );
}
