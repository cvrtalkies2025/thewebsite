"use client";

import { useEffect, useRef } from "react";
import { CategoryChip, EditorialDivider, TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import type { ConceptExample } from "@/types/content";

interface DetailedBreakdownModalProps {
  example: ConceptExample | null;
  onClose: () => void;
}

export function DetailedBreakdownModal({
  example,
  onClose,
}: DetailedBreakdownModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!example) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on mount for predictable keyboard navigation
    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 10);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocus?.focus?.();
    };
  }, [example, onClose]);

  if (!example) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="breakdown-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/80 p-3 backdrop-blur-xs sm:p-6"
    >
      <div
        ref={dialogRef}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[85vh] w-full max-w-[960px] flex-col border border-border-strong bg-cinema-black shadow-2xl"
      >
        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-5 py-4 md:px-8 md:py-5">
          <div className="flex flex-wrap items-center gap-3">
            <TechnicalLabel accent>{example.code}</TechnicalLabel>
            <CategoryChip tone="neutral">{example.category}</CategoryChip>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close detailed breakdown"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[3px] border border-border-subtle bg-charcoal text-warm-ivory transition-colors duration-200 hover:border-cinema-red hover:bg-cinema-red hover:text-white"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 3L13 13M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.6"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable Content Hierarchy */}
        <div className="overflow-y-auto px-5 py-6 md:px-8 md:py-8">
          {/* 1. Technique Title */}
          <h2
            id="breakdown-modal-title"
            className="type-h2 text-warm-ivory"
          >
            {example.title}
          </h2>

          {/* 2. Introduction */}
          <p className="type-body-lg mt-4 text-film-white">
            {example.modal.introduction}
          </p>

          {/* 3. Main Film Example / Still */}
          <div className="mt-6 aspect-video w-full overflow-hidden border border-border-subtle bg-charcoal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={example.image.src}
              alt={example.image.alt}
              style={{ objectPosition: example.image.focalPoint ?? "50% 50%" }}
              className="h-full w-full object-cover"
            />
          </div>

          {/* 4. Understanding the Technique & 5. How it is used in the scene */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div>
              <TechnicalLabel className="mb-2.5 text-warm-ivory">
                UNDERSTANDING THE TECHNIQUE
              </TechnicalLabel>
              <p className="type-body-md text-muted-grey">
                {example.modal.understanding}
              </p>
            </div>

            <div>
              <TechnicalLabel className="mb-2.5 text-warm-ivory">
                HOW IT IS USED IN THE SCENE
              </TechnicalLabel>
              <p className="type-body-md text-muted-grey">
                {example.modal.inSceneUsage}
              </p>
            </div>
          </div>

          {example.modal.technicalNotes &&
          example.modal.technicalNotes.length > 0 ? (
            <div className="mt-8 border border-border-subtle bg-charcoal p-5">
              <TechnicalLabel accent className="mb-3">
                PRACTICAL ON-SET NOTES
              </TechnicalLabel>
              <ul className="space-y-2">
                {example.modal.technicalNotes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 font-sans text-[14px] text-film-white"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-cinema-red"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {/* 6. Additional Visual References / Comparisons */}
          {example.modal.references && example.modal.references.length > 0 ? (
            <>
              <EditorialDivider className="my-8" />
              <div>
                <TechnicalLabel className="mb-4 text-warm-ivory">
                  VISUAL REFERENCES & COMPARISONS
                </TechnicalLabel>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {example.modal.references.map((ref, idx) => (
                    <figure
                      key={idx}
                      className="border border-border-subtle bg-charcoal"
                    >
                      <div className="aspect-video w-full overflow-hidden bg-surface-elevated">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={ref.image.src}
                          alt={ref.image.alt}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <figcaption className="p-4">
                        <span className="type-technical block text-film-white">
                          {ref.label}
                        </span>
                        <span className="mt-1.5 block font-sans text-[13px] text-muted-grey">
                          {ref.caption}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
