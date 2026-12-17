"use client";

import { useState } from "react";
import type { CinedexCategoryItem } from "@/types/content";

interface CinedexPanelsProps {
  categories: CinedexCategoryItem[];
  variant?: "homepage" | "fullscreen";
}

function ComingSoonMarquee({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden border-y border-border-subtle bg-cinema-black/65 py-3 backdrop-blur-[2px] md:py-4 ${className}`}
    >
      <div className="cinedex-marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {Array.from({ length: 4 }, (_, index) => (
              <span
                key={index}
                className="mx-4 inline-flex items-center gap-4 font-display text-[28px] font-bold uppercase tracking-[0.08em] text-cinema-red md:mx-8 md:gap-8 md:text-[40px]"
              >
                COMING SOON
                <span className="h-2 w-2 rotate-45 bg-cinema-red/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function CinedexPanels({
  categories,
  variant = "homepage",
}: CinedexPanelsProps) {
  const [activeDesktopIndex, setActiveDesktopIndex] = useState<number | null>(
    null
  );
  const [selectedTabletIndex, setSelectedTabletIndex] = useState<number>(0);

  const isFullscreen = variant === "fullscreen";

  return (
    <div className="relative">
      <span className="sr-only">CINEDEX coming soon</span>
      {/* DESKTOP (1024px+): Four vertical photographic panels with ~40% expansion on hover/focus */}
      <div
        className={`hidden lg:flex ${
          isFullscreen ? "h-[calc(100vh-144px)] min-h-[560px]" : "h-[580px]"
        } w-full overflow-hidden border border-border-subtle bg-cinema-black`}
      >
        {categories.map((category, index) => {
          const isActive = activeDesktopIndex === index;
          const hasAnyActive = activeDesktopIndex !== null;

          // Baseline 25% each -> active expands to ~38-40% while others contract proportionally
          const flexWeight = !hasAnyActive
            ? 1
            : isActive
              ? 1.6
              : 0.8;

          return (
            <div
              key={category.id}
              onMouseEnter={() => setActiveDesktopIndex(index)}
              onMouseLeave={() => setActiveDesktopIndex(null)}
              style={{ flex: flexWeight }}
              className="group relative flex h-full min-w-0 flex-col justify-end overflow-hidden border-r border-border-subtle last:border-r-0 transition-[flex] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image.src}
                alt={category.image.alt}
                style={{
                  objectPosition: category.image.focalPoint ?? "50% 50%",
                }}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "scale-[1.03] saturate-100 brightness-90"
                    : "scale-100 saturate-[0.65] brightness-[0.66]"
                }`}
              />

              {/* Restrained dark scrim for legible typography */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-t from-cinema-black/95 via-cinema-black/45 to-cinema-black/25 transition-opacity duration-[400ms] ${
                  isActive ? "opacity-85" : "opacity-95"
                }`}
              />

              {/* Subtle top accent line when active */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] bg-cinema-red transition-transform duration-300 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />

              {/* Text directly over image without extra decorative clutter */}
              <div className="relative z-10 p-7 xl:p-8">
                <h3 className="font-display text-[26px] font-bold leading-[1.05] tracking-[-0.02em] text-warm-ivory xl:text-[30px]">
                  {category.title}
                </h3>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "mt-3 grid-rows-[1fr] opacity-100"
                      : "mt-0 grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden font-sans text-[14px] leading-[1.55] text-film-white">
                    {category.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <ComingSoonMarquee className="absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 lg:block" />

      {/* TABLET (768px–1023px): Touch-selectable 2x2 photographic panel grid */}
      <div className="hidden grid-cols-2 gap-4 md:grid lg:hidden">
        {categories.map((category, index) => {
          const isSelected = selectedTabletIndex === index;
          return (
            <div
              key={category.id}
              onClick={() => setSelectedTabletIndex(index)}
              className={`relative flex aspect-[4/4.6] flex-col justify-end overflow-hidden border transition-colors duration-300 ${
                isSelected ? "border-cinema-red" : "border-border-subtle"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={category.image.src}
                alt={category.image.alt}
                style={{
                  objectPosition: category.image.focalPoint ?? "50% 50%",
                }}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-350 ${
                  isSelected
                    ? "scale-[1.02] saturate-100 brightness-90"
                    : "saturate-[0.75] brightness-[0.7]"
                }`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-cinema-black/95 via-cinema-black/45 to-cinema-black/20"
              />
              <div className="relative z-10 p-6">
                <h3 className="font-display text-[26px] font-bold leading-[1.08] tracking-[-0.02em] text-warm-ivory">
                  {category.title}
                </h3>
                <p className="mt-2.5 font-sans text-[14px] leading-[1.55] text-film-white">
                  {category.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <ComingSoonMarquee className="absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 md:block lg:hidden" />

      {/* MOBILE (<768px): Sticky overlapping stack — full-screen rectangular panels covering previous completely */}
      <div className="relative md:hidden">
        {categories.map((category, index) => (
          <div
            key={category.id}
            style={{ zIndex: index + 1 }}
            className="sticky top-0 flex h-[100svh] w-full flex-col justify-end overflow-hidden bg-cinema-black"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={category.image.src}
              alt={category.image.alt}
              style={{
                objectPosition: category.image.focalPoint ?? "50% 50%",
              }}
              className="absolute inset-0 h-full w-full object-cover saturate-100 brightness-[0.82]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-cinema-black via-cinema-black/40 to-cinema-black/20"
            />
            <ComingSoonMarquee className="absolute inset-x-0 top-[38%] z-20" />
            <div className="relative z-10 px-6 pb-14">
              <h3 className="font-display text-[34px] font-bold leading-[1.02] tracking-[-0.025em] text-warm-ivory">
                {category.title}
              </h3>
              <p className="mt-3 max-w-sm font-sans text-[15px] leading-[1.55] text-film-white">
                {category.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
