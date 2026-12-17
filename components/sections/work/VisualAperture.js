"use client";

import Image from "next/image";
import PixelRevealOverlay from "@/components/ui/PixelRevealOverlay";

/**
 * Sharp-cornered (0px border-radius) visual aperture frame for Work Experience.
 * Aligned with the site's crisp White (#F9F9FB) & Orange (#D97706) palette
 * and animated with a staggered pixelated reveal overlay.
 */
export default function VisualAperture({
  visual,
  indexLabel,
  compact = false,
  triggerKey = 0,
}) {
  const hasImage = Boolean(visual?.src);

  return (
    <div
      data-triptych-aperture
      className={`group/aperture relative w-full rounded-none border border-[var(--work-border,#E2E4EA)] bg-[var(--work-linen,#F1F2F6)] overflow-hidden select-none ${
        compact ? "aspect-[16/10]" : "aspect-[4/3]"
      }`}
    >
      {hasImage ? (
        <>
          <Image
            src={visual.src}
            alt={visual.alt || visual.slotTitle}
            fill
            sizes="(max-width: 768px) 92vw, 30vw"
            className="object-cover transition-transform duration-700 ease-out group-hover/aperture:scale-[1.03]"
            style={{ objectPosition: visual.objectPosition || "center" }}
          />
          <PixelRevealOverlay
            theme="light"
            mode={compact ? "scroll" : "mount"}
            triggerKey={triggerKey}
            cols={10}
            rows={6}
          />
        </>
      ) : (
        <div className="relative w-full h-full flex flex-col justify-between p-4 lg:p-5">
          {/* Hairline architectural corner registration ticks */}
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#D97706]/70"
          />
          <span
            aria-hidden="true"
            className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#D97706]/70"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-[#D97706]/70"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-[#D97706]/70"
          />

          {/* Top metadata row */}
          <div className="flex items-center justify-between gap-2 border-b border-[var(--work-border,#E2E4EA)] pb-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#D97706] font-semibold">
              {indexLabel} {"//"} VISUAL SLOT
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--work-muted,#64748B)]">
              {visual?.aspectLabel || "4 : 3 APERTURE"}
            </span>
          </div>

          {/* Center architectural crosshair & slot description */}
          <div className="my-auto py-3 flex flex-col items-start gap-1.5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#D97706]" />
              <p className="text-xs lg:text-sm font-semibold tracking-tight text-[var(--work-ink,#0A0A0A)]">
                {visual?.slotTitle}
              </p>
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--work-muted,#64748B)]">
              {visual?.slotNote}
            </p>
          </div>

          {/* Bottom asset swap path hint */}
          <div className="border-t border-[var(--work-border,#E2E4EA)] pt-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[9px] text-[var(--work-muted,#64748B)] truncate">
              {visual?.placeholderPath}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#D97706] shrink-0">
              0PX FRAME
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
