"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import VisualAperture from "./VisualAperture";

/**
 * Desktop (>= 768px) Expanding Triptych layout.
 * Renders 3 full-height columns separated by 1px vertical hairlines:
 * active column (~65% width) + two compressed vertical book-spines (~17.5% each).
 */
export default function DesktopTriptych({
  items,
  activeIndex,
  onSelectSpine,
  progressBarRef,
  reducedMotion,
}) {
  const activePanelBodyRef = useRef(null);
  const stageRef = useRef(null);

  // Measure exact 65% stage width so inner editorial layout never reflows during flex-basis transitions
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateWidthVar = () => {
      const targetWidth = Math.floor(stage.clientWidth * 0.65);
      if (targetWidth > 0) {
        stage.style.setProperty("--triptych-active-w", `${targetWidth}px`);
      }
    };

    updateWidthVar();
    const ro = new ResizeObserver(updateWidthVar);
    ro.observe(stage);

    return () => ro.disconnect();
  }, []);

  // Staggered GPU-friendly reveal whenever the active panel changes
  useEffect(() => {
    const container = activePanelBodyRef.current;
    if (!container) return;

    const revealEls = container.querySelectorAll("[data-triptych-reveal]");
    const apertureEl = container.querySelector("[data-triptych-aperture]");

    if (reducedMotion) {
      gsap.set(revealEls, { opacity: 1, y: 0, clearProps: "transform" });
      if (apertureEl) {
        gsap.set(apertureEl, {
          opacity: 1,
          clipPath: "inset(0 0% 0 0)",
        });
      }
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        revealEls,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (apertureEl) {
        gsap.fromTo(
          apertureEl,
          { clipPath: "inset(0 100% 0 0)", opacity: 0.7 },
          {
            clipPath: "inset(0 0% 0 0)",
            opacity: 1,
            duration: 0.65,
            delay: 0.08,
            ease: "power3.inOut",
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  const activeItem = items[activeIndex] || items[0];

  return (
    <div className="hidden md:flex flex-col w-full h-screen min-h-[680px] bg-[var(--work-ivory,#F8F6F1)] text-[var(--work-ink,#1A1A1A)] overflow-hidden">
      {/* Top Architectural Header Bar */}
      <header className="relative shrink-0 w-full px-6 md:px-10 lg:px-12 h-16 border-b border-[var(--work-border,#D6D1C7)] bg-[var(--work-ivory,#F8F6F1)] flex items-center justify-between gap-4 z-20">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 bg-[var(--work-slate,#3E5C76)]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--work-muted,#5C5852)] font-semibold">
              Professional Path
            </span>
          </div>
          <span
            aria-hidden="true"
            className="h-3.5 w-px bg-[var(--work-border,#D6D1C7)]"
          />
          <h2 className="font-display text-lg lg:text-xl font-semibold tracking-tight text-[var(--work-ink,#1A1A1A)] truncate">
            Work Experience
          </h2>
        </div>

        {/* Right Quick-Step Index & Counter */}
        <div className="flex items-center gap-4 shrink-0">
          <div
            role="tablist"
            aria-label="Work experience roles"
            className="flex items-center border border-[var(--work-border,#D6D1C7)]"
          >
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => onSelectSpine(idx)}
                  data-cursor="pointer"
                  className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] transition-colors duration-200 border-r last:border-r-0 border-[var(--work-border,#D6D1C7)] cursor-pointer ${
                    isCurrent
                      ? "bg-[var(--work-slate,#3E5C76)] text-[#F8F6F1] font-semibold"
                      : "bg-transparent text-[var(--work-muted,#5C5852)] hover:text-[var(--work-ink,#1A1A1A)] hover:bg-[var(--work-linen,#EFECE5)]"
                  }`}
                >
                  {item.index}
                </button>
              );
            })}
          </div>
          <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--work-muted,#5C5852)]">
            {activeItem.index} / 0{items.length}
          </span>
        </div>

        {/* Thin Slate-Blue Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[var(--work-slate,#3E5C76)] origin-left will-change-transform"
            style={{
              transform: reducedMotion
                ? `scaleX(${(activeIndex + 1) / items.length})`
                : "scaleX(0)",
              transition: reducedMotion ? "transform 200ms ease" : undefined,
            }}
          />
        </div>
      </header>

      {/* 3-Column Expanding Triptych Stage */}
      <div ref={stageRef} className="flex-1 flex flex-row min-h-0 w-full">
        {items.map((exp, idx) => {
          const isActive = idx === activeIndex;

          return (
            <div
              key={exp.id}
              style={{
                flexBasis: isActive ? "65%" : "17.5%",
                flexGrow: 0,
                flexShrink: 0,
              }}
              className={`relative h-full min-w-0 overflow-hidden border-r last:border-r-0 border-[var(--work-border,#D6D1C7)] ${
                reducedMotion
                  ? ""
                  : "transition-[flex-basis,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              } ${
                isActive
                  ? "bg-[var(--work-ivory,#F8F6F1)]"
                  : "bg-[var(--work-linen,#EFECE5)] hover:bg-[#E7E3DA]"
              }`}
            >
              {isActive ? (
                /* Expanded Active Editorial Panel (~65% width) */
                <article
                  ref={activePanelBodyRef}
                  style={{ width: "var(--triptych-active-w, 100%)" }}
                  className="relative h-full flex flex-col justify-between px-6 md:px-8 lg:px-12 pt-7 lg:pt-10 pb-24 overflow-hidden select-text"
                >
                  {/* Huge Low-Contrast Index Numeral Anchored in Bottom Corner */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-3 right-5 lg:right-8 font-display font-bold tracking-tighter leading-[0.82] text-[10rem] lg:text-[14rem] xl:text-[16rem] text-[#1A1A1A]/[0.07] z-0"
                  >
                    {exp.index}
                  </span>

                  {/* Main 2-Column Editorial Content + Right Visual Aperture */}
                  <div className="relative z-10 my-auto grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] gap-6 lg:gap-10 items-center w-full">
                    {/* Left Editorial Column */}
                    <div className="flex flex-col gap-4 lg:gap-5 min-w-0">
                      {/* Meta & Active Index Dot */}
                      <div
                        data-triptych-reveal
                        className="flex flex-wrap items-center gap-2.5"
                      >
                        <span className="w-2 h-2 bg-[var(--work-slate,#3E5C76)] shrink-0" />
                        <span className="font-mono text-[10px] lg:text-[11px] uppercase tracking-[0.18em] text-[var(--work-slate,#3E5C76)] font-semibold">
                          {exp.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[var(--work-border,#D6D1C7)]"
                        >
                          /
                        </span>
                        <span className="font-mono text-[10px] lg:text-[11px] uppercase tracking-[0.14em] text-[var(--work-muted,#5C5852)]">
                          {exp.meta}
                        </span>
                      </div>

                      {/* Role Title & Organization */}
                      <div data-triptych-reveal className="space-y-1.5">
                        <h3 className="font-display text-2xl lg:text-4xl font-semibold tracking-tight leading-[1.12] text-[var(--work-ink,#1A1A1A)]">
                          {exp.role}
                        </h3>
                        <p className="text-xs lg:text-sm font-medium text-[var(--work-muted,#5C5852)]">
                          {exp.organization}
                        </p>
                      </div>

                      {/* One-Liner */}
                      <p
                        data-triptych-reveal
                        className="text-sm lg:text-base leading-relaxed text-[var(--work-ink,#1A1A1A)]/90 border-l-2 border-[var(--work-slate,#3E5C76)] pl-3.5 max-w-xl"
                      >
                        {exp.oneLiner}
                      </p>

                      {/* Highlights List */}
                      <ul
                        data-triptych-reveal
                        className="space-y-2.5 pt-1 max-w-xl"
                      >
                        {exp.highlights.map((bullet, bIdx) => (
                          <li
                            key={bIdx}
                            className="flex items-start gap-3 text-xs lg:text-[13px] leading-relaxed text-[var(--work-muted,#5C5852)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-[1px] bg-[var(--work-slate,#3E5C76)] shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Verified Links (when present, e.g. GoldenHire) */}
                      {exp.links && exp.links.length > 0 && (
                        <div
                          data-triptych-reveal
                          className="flex flex-wrap items-center gap-3 pt-1"
                        >
                          {exp.links.map((linkItem) => (
                            <a
                              key={linkItem.href}
                              href={linkItem.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              data-cursor="pointer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[var(--work-slate,#3E5C76)] text-[11px] font-mono uppercase tracking-[0.14em] text-[var(--work-slate,#3E5C76)] hover:bg-[var(--work-slate,#3E5C76)] hover:text-[#F8F6F1] transition-colors duration-200 rounded-none"
                            >
                              <span>{linkItem.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          ))}
                        </div>
                      )}

                      {/* Tags */}
                      <div
                        data-triptych-reveal
                        className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--work-border,#D6D1C7)]"
                      >
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 border border-[var(--work-border,#D6D1C7)] bg-[#EFECE5]/60 font-mono text-[9px] lg:text-[10px] uppercase tracking-[0.12em] text-[var(--work-muted,#5C5852)] rounded-none"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Visual Aperture Frame */}
                    <div className="min-w-0 w-full flex flex-col gap-2">
                      <VisualAperture
                        visual={exp.visual}
                        indexLabel={exp.index}
                      />
                    </div>
                  </div>

                  {/* Subtle Footer Cue inside Active Panel */}
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--work-muted,#5C5852)]">
                    <span>
                      {reducedMotion
                        ? "Select a spine to inspect role"
                        : "Scroll or select a spine"}
                    </span>
                    <span className="hidden lg:inline text-[var(--work-slate,#3E5C76)]">
                      {exp.spineLabel}
                    </span>
                  </div>
                </article>
              ) : (
                /* Compressed Book-Spine (~17.5% width) */
                <button
                  type="button"
                  onClick={() => onSelectSpine(idx)}
                  data-cursor="pointer"
                  aria-label={`Expand ${exp.role}`}
                  aria-expanded={false}
                  className="group w-full h-full flex flex-col items-center justify-between py-7 lg:py-9 px-3 pb-24 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--work-slate,#3E5C76)]"
                >
                  {/* Top Index Number */}
                  <div className="flex flex-col items-center gap-2">
                    <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--work-muted,#5C5852)] group-hover:text-[var(--work-slate,#3E5C76)] transition-colors duration-200">
                      {exp.index}
                    </span>
                    <span className="w-4 h-px bg-[var(--work-border,#D6D1C7)] group-hover:bg-[var(--work-slate,#3E5C76)] transition-colors duration-200" />
                  </div>

                  {/* Rotated Vertical Role Label */}
                  <div className="flex-1 flex items-center justify-center py-4 min-h-0">
                    <span
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                      className="font-mono text-[11px] lg:text-xs font-semibold uppercase tracking-[0.26em] text-[var(--work-ink,#1A1A1A)]/75 group-hover:text-[var(--work-slate,#3E5C76)] transition-colors duration-200 whitespace-nowrap"
                    >
                      {exp.spineLabel}
                    </span>
                  </div>

                  {/* Bottom Expand Cue */}
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="w-5 h-5 border border-[var(--work-border,#D6D1C7)] group-hover:border-[var(--work-slate,#3E5C76)] group-hover:text-[var(--work-slate,#3E5C76)] flex items-center justify-center font-mono text-xs text-[var(--work-muted,#5C5852)] transition-colors duration-200">
                      +
                    </span>
                  </div>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
