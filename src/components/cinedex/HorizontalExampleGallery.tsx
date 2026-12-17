"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ConceptExample } from "@/types/content";
import { ConceptExampleCard } from "./ConceptExampleCard";

interface HorizontalExampleGalleryProps {
  examples: ConceptExample[];
  galleryTitle: string;
  onSelectExample: (example: ConceptExample) => void;
}

export function HorizontalExampleGallery({
  examples,
  galleryTitle,
  onSelectExample,
}: HorizontalExampleGalleryProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(examples.length > 1);

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 8);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons, examples.length]);

  const scrollBySlide = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const isDesktop = window.innerWidth >= 768;
    const step = isDesktop ? el.clientWidth * 0.52 : el.clientWidth * 0.9;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div>
      {/* Independent Horizontal Controls */}
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted-grey">
          {String(examples.length).padStart(2, "0")} VISUAL{" "}
          {examples.length === 1 ? "EXAMPLE" : "EXAMPLES"}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollBySlide(-1)}
            disabled={!canScrollPrev}
            aria-label={`Previous examples in ${galleryTitle}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border-subtle bg-charcoal text-warm-ivory transition-colors duration-200 hover:border-cinema-red disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            onClick={() => scrollBySlide(1)}
            disabled={!canScrollNext}
            aria-label={`Next examples in ${galleryTitle}`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border-subtle bg-charcoal text-warm-ivory transition-colors duration-200 hover:border-cinema-red disabled:cursor-not-allowed disabled:opacity-35"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Horizontal Gallery: 2 visible on Desktop/Tablet, 1 visible on Mobile */}
      <div
        ref={scrollerRef}
        onScroll={updateScrollButtons}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:gap-6"
      >
        {examples.map((example) => (
          <div
            key={example.id}
            className="w-[88%] shrink-0 snap-start sm:w-[78%] md:w-[calc(50%-12px)]"
          >
            <ConceptExampleCard example={example} onSelect={onSelectExample} />
          </div>
        ))}
      </div>
    </div>
  );
}
