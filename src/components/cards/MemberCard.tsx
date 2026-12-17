import { TechnicalLabel } from "@/components/ui/LabelsAndDividers";
import type { Member } from "@/types/content";

interface MemberCardProps {
  member: Member;
}

export function MemberCard({ member }: MemberCardProps) {
  const slotNumber = String(member.hierarchyOrder).padStart(2, "0");

  return (
    <article className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-[16px] border border-border-subtle bg-surface-elevated shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition-transform duration-300 hover:-translate-y-1">
      <div className="absolute inset-0">
        {member.portrait ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={member.portrait.src}
            alt={member.portrait.alt}
            loading="lazy"
            style={{ objectPosition: member.portrait.focalPoint ?? "50% 25%" }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-4 md:p-5">
            <div className="flex items-start justify-between">
              <TechnicalLabel>SLOT {slotNumber}</TechnicalLabel>
              <span
                aria-hidden="true"
                className="h-2 w-2 border border-cinema-red"
              />
            </div>

            <div className="my-auto flex flex-col items-center justify-center text-center">
              <div
                aria-hidden="true"
                className="flex h-14 w-14 items-center justify-center border border-border-strong text-muted-grey"
              >
                <span className="font-mono text-[12px] tracking-[0.12em]">
                  {slotNumber}
                </span>
              </div>
              <span className="mt-3 font-mono text-[11px] uppercase tracking-[0.08em] text-text-disabled">
                Portrait Placeholder
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-border-subtle pt-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
                2026–2027
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-text-disabled">
                ADD PHOTO
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-cinema-black/95 via-cinema-black/30 to-transparent" />

      <div className="relative z-10 mt-auto px-4 pb-4 pt-20 md:px-5 md:pb-5">
        <h3 className="font-display text-[18px] font-semibold leading-tight tracking-[-0.01em] text-warm-ivory drop-shadow-md md:text-[20px]">
          {member.name}
        </h3>
        <p className="mt-1 font-sans text-[13px] leading-snug text-film-white/95 md:text-[14px]">
          {member.designation}
        </p>
      </div>
    </article>
  );
}
