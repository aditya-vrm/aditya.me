"use client";

import Image from "next/image";
import PixelRevealOverlay from "@/components/ui/PixelRevealOverlay";

/**
 * Sharp 0px architectural media frame for Archive Chapter Plates.
 * Supports:
 * - Optional muted autoplaying looping <video> with image poster fallback
 * - Real Next.js <Image> with optional object-position crop (for multi-crop mosaics)
 * - Clean monochrome architectural placeholder slot when `image` is null (zero 404s)
 */
export default function PlateMedia({
  src,
  alt,
  video,
  href,
  aspectClass = "aspect-[16/10]",
  objectPosition = "center",
  cropZoom = false,
  slotIndex,
  slotTitle,
  slotNote,
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 60vw",
}) {
  const hasMedia = Boolean(video || src);

  const innerContent = hasMedia ? (
    <div
      data-archive-parallax
      className="relative w-full h-full will-change-transform"
    >
      {video ? (
        <video
          src={video}
          poster={src || undefined}
          autoPlay
          muted
          loop
          playsInline
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
            href ? "lg:group-hover/plate:scale-[1.03]" : ""
          }`}
          style={{ objectPosition }}
        />
      ) : (
        <Image
          src={src}
          alt={alt || slotTitle || "Project preview"}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized={true}
          className={`object-cover transition-transform duration-700 ease-out ${
            cropZoom ? "scale-[1.28]" : ""
          } ${
            href
              ? cropZoom
                ? "lg:group-hover/plate:scale-[1.32]"
                : "lg:group-hover/plate:scale-[1.03]"
              : ""
          }`}
          style={{ objectPosition }}
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#060608]/55 via-transparent to-transparent pointer-events-none"
      />
      <PixelRevealOverlay theme="dark" mode="scroll" cols={10} rows={6} />
    </div>
  ) : (
    /* Clean architectural slot when screenshot is not yet supplied */
    <div className="relative w-full h-full flex flex-col justify-between p-5 lg:p-7 bg-[#0A0A0D] select-none">
      {/* Subtle architectural corner ticks */}
      <span
        aria-hidden="true"
        className="absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#D97706]/60"
      />
      <span
        aria-hidden="true"
        className="absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-[#D97706]/60"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-3 w-2.5 h-2.5 border-b border-l border-[#D97706]/60"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-[#D97706]/60"
      />

      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D97706]">
          CASE {slotIndex} {"//"} PLATE SLOT
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
          0PX ARCHITECTURAL FRAME
        </span>
      </div>

      <div className="my-auto py-4 space-y-2 max-w-md">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#D97706]" />
          <p className="font-display text-sm lg:text-base font-semibold text-white/90 tracking-tight">
            {slotTitle}
          </p>
        </div>
        <p className="font-mono text-[11px] leading-relaxed text-white/45">
          {slotNote || "// TODO: Add project screenshot under public/images/projects/"}
        </p>
      </div>

      <div className="border-t border-white/10 pt-2.5 flex items-center justify-between">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35">
          ASSET PENDING
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#D97706]/80">
          READY FOR SWAP
        </span>
      </div>
    </div>
  );

  const frameClasses = `group/plate relative block w-full ${aspectClass} rounded-none border border-white/10 bg-[#0C0C0F] overflow-hidden`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="View"
        aria-label={`Open ${slotTitle || "project"}`}
        className={`${frameClasses} focus-visible:outline-2 focus-visible:outline-[#D97706] focus-visible:outline-offset-4`}
      >
        <div data-archive-wipe className="w-full h-full overflow-hidden">
          {innerContent}
        </div>
      </a>
    );
  }

  return (
    <div className={frameClasses}>
      <div data-archive-wipe className="w-full h-full overflow-hidden">
        {innerContent}
      </div>
    </div>
  );
}
