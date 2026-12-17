"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";
import VisualAperture from "./VisualAperture";

/**
 * Desktop (>= 768px) Expanding Triptych layout.
 * Re-themed in the portfolio's crisp White (#F9F9FB) & Orange (#D97706) palette
 * with transparent/layered z-index stacking so the continuous orange connecting SVG line
 * flows visibly across the background behind text and visual frames.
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
            delay: 0.06,
            ease: "power3.inOut",
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [activeIndex, reducedMotion]);

  const activeItem = items[activeIndex] || items[0];

  return (
    <div className="hidden md:flex flex-col w-full h-screen min-h-[680px] bg-transparent text-[var(--work-ink,#0A0A0A)] overflow-hidden">
      {/* Top Architectural Header Bar */}
      <header className="relative shrink-0 w-full px-6 md:px-10 lg:px-12 h-16 border-b border-[var(--work-border,#E2E4EA)] bg-[var(--work-ivory,#F9F9FB)]/90 backdrop-blur-[2px] flex items-center justify-between gap-4 z-20">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-2 h-2 bg-[#D97706]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D97706] font-extrabold">
              Professional Path
            </span>
          </div>
          <span
            aria-hidden="true"
            className="h-3.5 w-px bg-[var(--work-border,#E2E4EA)]"
          />
          <h2 className="font-display text-lg lg:text-xl font-semibold tracking-tight text-[var(--work-ink,#0A0A0A)] truncate">
            Work <span className="text-gradient-accent">Experience</span>
          </h2>
        </div>

        {/* Right Quick-Step Index & Counter */}
        <div className="flex items-center gap-4 shrink-0">
          <div
            role="tablist"
            aria-label="Work experience roles"
            className="flex items-center border border-[var(--work-border,#E2E4EA)] bg-white"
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
                  className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] transition-colors duration-200 border-r last:border-r-0 border-[var(--work-border,#E2E4EA)] cursor-pointer ${
                    isCurrent
                      ? "bg-[#D97706] text-white font-semibold"
                      : "bg-transparent text-[var(--work-muted,#64748B)] hover:text-[var(--work-ink,#0A0A0A)] hover:bg-[var(--work-linen,#F1F2F6)]"
                  }`}
                >
                  {item.index}
                </button>
              );
            })}
          </div>
          <span className="hidden lg:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--work-muted,#64748B)]">
            {activeItem.index} / 0{items.length}
          </span>
        </div>

        {/* Thin Orange Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent pointer-events-none"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full bg-[#D97706] origin-left will-change-transform"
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
              className={`relative h-full min-w-0 overflow-hidden border-r last:border-r-0 border-[var(--work-border,#E2E4EA)] ${
                reducedMotion
                  ? ""
                  : "transition-[flex-basis,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              } ${
                isActive
                  ? "bg-white/75"
                  : "bg-[var(--work-linen,#F1F2F6)]/80 hover:bg-[#E8EAF0]/85"
              }`}
            >
              {isActive ? (
                /* Expanded Active Editorial Panel (~65% width) */
                <article
                  ref={activePanelBodyRef}
                  style={{ width: "var(--triptych-active-w, 100%)" }}
                  className="relative z-20 h-full flex flex-col justify-between px-6 md:px-8 lg:px-12 pt-7 lg:pt-10 pb-24 overflow-hidden select-text"
                >
                  {/* Huge Low-Contrast Index Numeral Anchored in Bottom Corner */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-3 right-5 lg:right-8 font-display font-bold tracking-tighter leading-[0.82] text-[10rem] lg:text-[14rem] xl:text-[16rem] text-[#0A0A0A]/[0.05] z-0"
                  >
                    {exp.index}
                  </span>

                  {/* Main 2-Column Editorial Content + Right Visual Aperture */}
                  <div className="relative z-10 my-auto grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] gap-6 lg:gap-10 items-center w-full">
                    {/* Left Editorial Column */}
                    <div className="flex flex-col gap-4 lg:gap-5 min-w-0">
                      {/* Meta & Active Orange Index Dot */}
                      <div
                        data-triptych-reveal
                        className="flex flex-wrap items-center gap-2.5"
                      >
                        <span className="w-2 h-2 bg-[#D97706] shrink-0" />
                        <span className="font-mono text-[10px] lg:text-[11px] uppercase tracking-[0.18em] text-[#D97706] font-semibold">
                          {exp.index}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[var(--work-border,#E2E4EA)]"
                        >
                          /
                        </span>
                        <span className="font-mono text-[10px] lg:text-[11px] uppercase tracking-[0.14em] text-[var(--work-muted,#64748B)]">
                          {exp.meta}
                        </span>
                      </div>

                      {/* Role Title & Organization */}
                      <div data-triptych-reveal className="space-y-1.5">
                        <h3 className="font-display text-2xl lg:text-4xl font-semibold tracking-tight leading-[1.12] text-[var(--work-ink,#0A0A0A)]">
                          {exp.role}
                        </h3>
                        <p className="text-xs lg:text-sm font-medium text-[var(--work-muted,#64748B)]">
                          {exp.organization}
                        </p>
                      </div>

                      {/* One-Liner */}
                      <p
                        data-triptych-reveal
                        className="text-sm lg:text-base leading-relaxed text-[var(--work-ink,#0A0A0A)]/90 border-l-2 border-[#D97706] pl-3.5 max-w-xl"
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
                            className="flex items-start gap-3 text-xs lg:text-[13px] leading-relaxed text-[var(--work-muted,#64748B)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 w-1.5 h-[1px] bg-[#D97706] shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Verified Links */}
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
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#D97706] text-[11px] font-mono uppercase tracking-[0.14em] text-[#D97706] hover:bg-[#D97706] hover:text-white transition-colors duration-200 rounded-none"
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
                        className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--work-border,#E2E4EA)]"
                      >
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 border border-[var(--work-border,#E2E4EA)] bg-[var(--work-ivory,#F9F9FB)] font-mono text-[9px] lg:text-[10px] uppercase tracking-[0.12em] text-[var(--work-muted,#64748B)] rounded-none"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Visual Aperture Frame with Pixelated Reveal */}
                    <div className="min-w-0 w-full flex flex-col gap-2">
                      <VisualAperture
                        visual={exp.visual}
                        indexLabel={exp.index}
                        triggerKey={activeIndex}
                      />
                    </div>
                  </div>

                  {/* Subtle Footer Cue inside Active Panel */}
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-[var(--work-muted,#64748B)]">
                    <span>
                      {reducedMotion
                        ? "Select a spine to inspect role"
                        : "Scroll or select a spine"}
                    </span>
                    <span className="hidden lg:inline text-[#D97706] font-semibold">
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
                  className="relative z-20 group w-full h-full flex flex-col items-center justify-between py-7 lg:py-9 px-3 pb-24 text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D97706]"
                >
                  {/* Top Index Number */}
                  <div className="flex flex-col items-center gap-2">
                    <span className="font-mono text-xs font-semibold tracking-[0.22em] text-[var(--work-muted,#64748B)] group-hover:text-[#D97706] transition-colors duration-200">
                      {exp.index}
                    </span>
                    <span className="w-4 h-px bg-[var(--work-border,#E2E4EA)] group-hover:bg-[#D97706] transition-colors duration-200" />
                  </div>

                  {/* Rotated Vertical Role Label */}
                  <div className="flex-1 flex items-center justify-center py-4 min-h-0">
                    <span
                      style={{
                        writingMode: "vertical-rl",
                        transform: "rotate(180deg)",
                      }}
                      className="font-mono text-[11px] lg:text-xs font-semibold uppercase tracking-[0.26em] text-[var(--work-ink,#0A0A0A)]/75 group-hover:text-[#D97706] transition-colors duration-200 whitespace-nowrap"
                    >
                      {exp.spineLabel}
                    </span>
                  </div>

                  {/* Bottom Expand Cue */}
                  <div className="flex flex-col items-center gap-1.5">
                    <span className="w-5 h-5 border border-[var(--work-border,#E2E4EA)] bg-white group-hover:border-[#D97706] group-hover:text-[#D97706] flex items-center justify-center font-mono text-xs text-[var(--work-muted,#64748B)] transition-colors duration-200">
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
