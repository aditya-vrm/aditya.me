"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import VisualAperture from "./VisualAperture";

/**
 * Mobile (< 768px) hairline-ruled accordion in the portfolio's crisp White (#F9F9FB) & Orange (#D97706) palette.
 * First item is expanded by default, with generous tap targets and no horizontal pinning.
 */
export default function MobileAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="md:hidden w-full bg-[var(--work-ivory,#F9F9FB)] text-[var(--work-ink,#0A0A0A)] border-t border-b border-[var(--work-border,#E2E4EA)]">
      {/* Section Header */}
      <div className="px-5 pt-12 pb-6 border-b border-[var(--work-border,#E2E4EA)]">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 bg-[#D97706]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#D97706] font-extrabold">
            Professional Path
          </span>
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--work-ink,#0A0A0A)]">
          Work <span className="text-gradient-accent">Experience</span>
        </h2>
      </div>

      {/* Accordion Items */}
      <div className="divide-y divide-[var(--work-border,#E2E4EA)]">
        {items.map((exp, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={exp.id}
              className={`transition-colors duration-200 ${
                isOpen
                  ? "bg-white"
                  : "bg-[var(--work-linen,#F1F2F6)]"
              }`}
            >
              {/* Generous Tap Target Header */}
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-expanded={isOpen}
                aria-controls={`work-accordion-panel-${exp.id}`}
                className="w-full min-h-[76px] px-5 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D97706]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`font-mono text-xs font-semibold tracking-[0.2em] pt-0.5 shrink-0 ${
                      isOpen
                        ? "text-[#D97706]"
                        : "text-[var(--work-muted,#64748B)]"
                    }`}
                  >
                    {exp.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--work-ink,#0A0A0A)] leading-snug">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--work-muted,#64748B)] mt-1 truncate">
                      {exp.organization}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`w-8 h-8 border flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? "border-[#D97706] text-[#D97706] bg-white"
                      : "border-[var(--work-border,#E2E4EA)] text-[var(--work-muted,#64748B)]"
                  }`}
                >
                  {isOpen ? (
                    <Minus className="w-3.5 h-3.5" />
                  ) : (
                    <Plus className="w-3.5 h-3.5" />
                  )}
                </span>
              </button>

              {/* Expanded Body */}
              {isOpen && (
                <div
                  id={`work-accordion-panel-${exp.id}`}
                  className="relative px-5 pb-8 pt-2 space-y-5 overflow-hidden border-t border-[var(--work-border,#E2E4EA)]/80"
                >
                  {/* Low-contrast background index numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-2 right-4 font-display font-bold tracking-tighter leading-[0.82] text-8xl text-[#0A0A0A]/[0.04]"
                  >
                    {exp.index}
                  </span>

                  <div className="relative z-10 space-y-4">
                    {/* Meta */}
                    <div className="flex items-center gap-2 pt-2">
                      <span className="w-1.5 h-1.5 bg-[#D97706]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D97706] font-semibold">
                        {exp.meta}
                      </span>
                    </div>

                    {/* One-Liner */}
                    <p className="text-sm leading-relaxed text-[var(--work-ink,#0A0A0A)] border-l-2 border-[#D97706] pl-3">
                      {exp.oneLiner}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2.5">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--work-muted,#64748B)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-[1px] bg-[#D97706] shrink-0"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Links */}
                    {exp.links && exp.links.length > 0 && (
                      <div className="flex flex-wrap gap-2.5">
                        {exp.links.map((linkItem) => (
                          <a
                            key={linkItem.href}
                            href={linkItem.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#D97706] text-[10px] font-mono uppercase tracking-[0.14em] text-[#D97706] hover:bg-[#D97706] hover:text-white transition-colors rounded-none"
                          >
                            <span>{linkItem.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    )}

                    {/* Visual Aperture Frame with Pixel Reveal */}
                    <VisualAperture
                      visual={exp.visual}
                      indexLabel={exp.index}
                      compact
                      triggerKey={openIndex}
                    />

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 border border-[var(--work-border,#E2E4EA)] bg-[var(--work-ivory,#F9F9FB)] font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--work-muted,#64748B)] rounded-none"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
