"use client";

import Image from "next/image";

/**
 * Sharp-cornered (0px border-radius) visual aperture frame for Work Experience.
 * Renders a real Next.js <Image> once `visual.src` is populated in lib/workExperience.js,
 * or a clean architectural Swiss-editorial placeholder frame in the meantime.
 */
export default function VisualAperture({ visual, indexLabel, compact = false }) {
  const hasImage = Boolean(visual?.src);

  return (
    <div
      data-triptych-aperture
      className={`relative w-full rounded-none border border-[#D6D1C7] bg-[#EFECE5] overflow-hidden select-none ${
        compact ? "aspect-[16/10]" : "aspect-[4/3]"
      }`}
    >
      {hasImage ? (
        <Image
          src={visual.src}
          alt={visual.alt || visual.slotTitle}
          fill
          sizes="(max-width: 768px) 92vw, 30vw"
          className="object-cover"
          style={{ objectPosition: visual.objectPosition || "center" }}
        />
      ) : (
        <div className="relative w-full h-full flex flex-col justify-between p-4 lg:p-5">
          {/* Hairline architectural corner registration ticks */}
          <span
            aria-hidden="true"
            className="absolute top-2.5 left-2.5 w-2.5 h-2.5 border-t border-l border-[#3E5C76]/60"
          />
          <span
            aria-hidden="true"
            className="absolute top-2.5 right-2.5 w-2.5 h-2.5 border-t border-r border-[#3E5C76]/60"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 left-2.5 w-2.5 h-2.5 border-b border-l border-[#3E5C76]/60"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-2.5 right-2.5 w-2.5 h-2.5 border-b border-r border-[#3E5C76]/60"
          />

          {/* Top metadata row */}
          <div className="flex items-center justify-between gap-2 border-b border-[#D6D1C7] pb-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#3E5C76] font-semibold">
              {indexLabel} {"//"} VISUAL SLOT
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#5C5852]">
              {visual?.aspectLabel || "4 : 3 APERTURE"}
            </span>
          </div>

          {/* Center architectural crosshair & slot description */}
          <div className="my-auto py-3 flex flex-col items-start gap-1.5">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#3E5C76]" />
              <p className="text-xs lg:text-sm font-semibold tracking-tight text-[#1A1A1A]">
                {visual?.slotTitle}
              </p>
            </div>
            <p className="text-[11px] leading-relaxed text-[#5C5852]">
              {visual?.slotNote}
            </p>
          </div>

          {/* Bottom asset swap path hint */}
          <div className="border-t border-[#D6D1C7] pt-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[9px] text-[#5C5852] truncate">
              {visual?.placeholderPath}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#3E5C76] shrink-0">
              0PX FRAME
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
