"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ResourceCard } from "@/components/cards/ResourceCard";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EditorialButton } from "@/components/ui/Buttons";
import {
  CategoryChip,
  EditorialDivider,
  TechnicalLabel,
} from "@/components/ui/LabelsAndDividers";
import type { ImageAsset, ResourceCategory, ResourceItem } from "@/types/content";

interface ResourcesRoomViewProps {
  banner: {
    code: string;
    title: string;
    tagline: string;
    description: string;
    image: ImageAsset;
  };
  categories: ResourceCategory[];
  resources: ResourceItem[];
}

export function ResourcesRoomView({
  banner,
  categories,
  resources,
}: ResourcesRoomViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ResourceCategory | "All"
  >("All");
  const [activeGuide, setActiveGuide] = useState<ResourceItem | null>(null);
  const closeGuideRef = useRef<HTMLButtonElement>(null);

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return resources.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.resourceType.toLowerCase().includes(query)
      );
    });
  }, [resources, searchQuery, selectedCategory]);

  const hasActiveFilters =
    selectedCategory !== "All" || searchQuery.trim().length > 0;

  const clearFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
  };

  useEffect(() => {
    if (!activeGuide) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeGuideRef.current?.focus(), 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveGuide(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [activeGuide]);

  return (
    <div>
      <div className="editorial-container pb-20 lg:pb-28">
        {/* A. Full-image intro banner with copy overlaid on the right */}
        <section className="relative left-1/2 h-[100svh] min-h-[520px] w-screen -translate-x-1/2 overflow-hidden border-b border-border-subtle bg-charcoal md:min-h-[580px]">
          <div className="absolute inset-x-0 top-[68px] z-20 px-6 py-6 md:top-[88px] md:px-8 lg:px-10">
            <div className="editorial-container px-0">
              <Breadcrumbs
                items={[
                  { label: "CINEDEX", href: "/cinedex" },
                  { label: "Resources Room" },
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
            <div className="w-full">
            <TechnicalLabel accent>{banner.code}</TechnicalLabel>
            <h1 className="type-h1 mt-4 text-warm-ivory">{banner.title}</h1>
            <p className="mt-3 font-mono text-[12px] uppercase tracking-[0.06em] text-film-white">
              {banner.tagline}
            </p>
            <p className="type-body-md mt-5 text-muted-grey">
              {banner.description}
            </p>
            </div>
          </div>
        </section>

        {/* B & C. Resource Library Filters & Search */}
        <section aria-label="Resource Library" className="mt-14 lg:mt-16">
          <div className="flex flex-col gap-6 border border-border-subtle bg-charcoal p-5 md:p-6">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
              {/* Search Input */}
              <div className="lg:col-span-5">
                <label
                  htmlFor="resource-search"
                  className="type-technical mb-2 block text-muted-grey"
                >
                  SEARCH LIBRARY
                </label>
                <div className="relative flex items-center">
                  <input
                    id="resource-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tools, templates, guides..."
                    className="h-12 w-full rounded-[3px] border border-border-strong bg-cinema-black px-4 pr-10 font-sans text-[15px] text-warm-ivory placeholder:text-text-disabled focus:border-cinema-red focus:outline-none"
                  />
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search query"
                      className="absolute right-2 inline-flex h-8 w-8 items-center justify-center text-muted-grey hover:text-warm-ivory"
                    >
                      ✕
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Category Filter Chips */}
              <div className="lg:col-span-7">
                <span className="type-technical mb-2 block text-muted-grey">
                  FILTER BY CATEGORY
                </span>
                <div
                  role="group"
                  aria-label="Resource categories"
                  className="flex flex-wrap gap-2"
                >
                  <button
                    type="button"
                    aria-pressed={selectedCategory === "All"}
                    onClick={() => setSelectedCategory("All")}
                    className={`min-h-[40px] rounded-[3px] border px-3.5 font-sans text-[13px] font-medium transition-colors duration-200 ${
                      selectedCategory === "All"
                        ? "border-cinema-red bg-cinema-red text-white"
                        : "border-border-subtle bg-surface-elevated text-film-white hover:border-border-strong"
                    }`}
                  >
                    All ({resources.length})
                  </button>

                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedCategory(cat)}
                        className={`min-h-[40px] rounded-[3px] border px-3.5 font-sans text-[13px] font-medium transition-colors duration-200 ${
                          active
                            ? "border-cinema-red bg-cinema-red text-white"
                            : "border-border-subtle bg-surface-elevated text-film-white hover:border-border-strong"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
              <span className="font-mono text-[12px] uppercase tracking-[0.06em] text-muted-grey">
                Showing {filteredResources.length} of {resources.length}{" "}
                resources
              </span>

              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="font-sans text-[13px] font-medium text-cinema-red underline underline-offset-4 hover:text-warm-ivory"
                >
                  Clear all filters
                </button>
              ) : null}
            </div>
          </div>

          {/* Resource Grid: Desktop 3 cols, Tablet 2 cols, Mobile 1 col */}
          {filteredResources.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onOpenInternal={(res) => setActiveGuide(res)}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-border-subtle bg-charcoal p-10 text-center">
              <TechnicalLabel accent>NO MATCHES</TechnicalLabel>
              <h2 className="type-h3 mt-3 text-warm-ivory">
                No resources match your current filter.
              </h2>
              <p className="type-body-md mx-auto mt-3 max-w-md text-muted-grey">
                Try clearing your search keyword or switching back to all
                categories.
              </p>
              <div className="mt-6 flex justify-center">
                <EditorialButton variant="secondary" onClick={clearFilters}>
                  Reset Filters
                </EditorialButton>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Internal Study Guide Modal (for Books & References entries) */}
      {activeGuide && activeGuide.internalDetail ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-guide-title"
          onClick={() => setActiveGuide(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[85vh] w-full max-w-[760px] flex-col border border-border-strong bg-cinema-black shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border-subtle px-6 py-4">
              <CategoryChip tone="accent">{activeGuide.category}</CategoryChip>
              <button
                ref={closeGuideRef}
                type="button"
                onClick={() => setActiveGuide(null)}
                aria-label="Close study guide"
                className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border-subtle bg-charcoal text-warm-ivory hover:border-cinema-red hover:bg-cinema-red hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto px-6 py-7 md:px-8">
              <h2 id="resource-guide-title" className="type-h2 text-warm-ivory">
                {activeGuide.title}
              </h2>
              <p className="mt-2 font-mono text-[12px] uppercase tracking-[0.06em] text-muted-grey">
                {activeGuide.resourceType}
              </p>

              <EditorialDivider className="my-6" />

              <div className="space-y-4">
                {activeGuide.internalDetail.overview.map((p, idx) => (
                  <p key={idx} className="type-body-lg text-film-white">
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-8 border border-border-subtle bg-charcoal p-5">
                <TechnicalLabel accent className="mb-3 block">
                  KEY APPLICATION NOTES
                </TechnicalLabel>
                <ul className="space-y-3">
                  {activeGuide.internalDetail.howToUse.map((line, idx) => (
                    <li
                      key={idx}
                      className="font-sans text-[14px] leading-relaxed text-muted-grey"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
