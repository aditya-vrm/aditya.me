"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import VisualAperture from "./VisualAperture";

/**
 * Mobile (< 768px) hairline-ruled Swiss-editorial accordion.
 * First item is expanded by default, with generous tap targets and no horizontal pinning.
 */
export default function MobileAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="md:hidden w-full bg-[var(--work-ivory,#F8F6F1)] text-[var(--work-ink,#1A1A1A)] border-t border-b border-[var(--work-border,#D6D1C7)]">
      {/* Section Header */}
      <div className="px-5 pt-12 pb-6 border-b border-[var(--work-border,#D6D1C7)]">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 bg-[var(--work-slate,#3E5C76)]" />
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--work-muted,#5C5852)] font-semibold">
            Professional Path
          </span>
        </div>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--work-ink,#1A1A1A)]">
          Work Experience
        </h2>
      </div>

      {/* Accordion Items */}
      <div className="divide-y divide-[var(--work-border,#D6D1C7)]">
        {items.map((exp, idx) => {
          const isOpen = openIndex === idx;

          return (
            <div
              key={exp.id}
              className={`transition-colors duration-200 ${
                isOpen
                  ? "bg-[var(--work-ivory,#F8F6F1)]"
                  : "bg-[var(--work-linen,#EFECE5)]"
              }`}
            >
              {/* Generous Tap Target Header */}
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-expanded={isOpen}
                aria-controls={`work-accordion-panel-${exp.id}`}
                className="w-full min-h-[76px] px-5 py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--work-slate,#3E5C76)]"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span
                    className={`font-mono text-xs font-semibold tracking-[0.2em] pt-0.5 shrink-0 ${
                      isOpen
                        ? "text-[var(--work-slate,#3E5C76)]"
                        : "text-[var(--work-muted,#5C5852)]"
                    }`}
                  >
                    {exp.index}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--work-ink,#1A1A1A)] leading-snug">
                      {exp.role}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--work-muted,#5C5852)] mt-1 truncate">
                      {exp.organization}
                    </p>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`w-8 h-8 border flex items-center justify-center shrink-0 transition-colors ${
                    isOpen
                      ? "border-[var(--work-slate,#3E5C76)] text-[var(--work-slate,#3E5C76)]"
                      : "border-[var(--work-border,#D6D1C7)] text-[var(--work-muted,#5C5852)]"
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
                  className="relative px-5 pb-8 pt-2 space-y-5 overflow-hidden border-t border-[var(--work-border,#D6D1C7)]/70"
                >
                  {/* Low-contrast background index numeral */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -bottom-2 right-4 font-display font-bold tracking-tighter leading-[0.82] text-8xl text-[#1A1A1A]/[0.06]"
                  >
                    {exp.index}
                  </span>

                  <div className="relative z-10 space-y-4">
                    {/* Meta */}
                    <div className="flex items-center gap-2 pt-2">
                      <span className="w-1.5 h-1.5 bg-[var(--work-slate,#3E5C76)]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--work-slate,#3E5C76)] font-semibold">
                        {exp.meta}
                      </span>
                    </div>

                    {/* One-Liner */}
                    <p className="text-sm leading-relaxed text-[var(--work-ink,#1A1A1A)] border-l-2 border-[var(--work-slate,#3E5C76)] pl-3">
                      {exp.oneLiner}
                    </p>

                    {/* Highlights */}
                    <ul className="space-y-2.5">
                      {exp.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--work-muted,#5C5852)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 w-1.5 h-[1px] bg-[var(--work-slate,#3E5C76)] shrink-0"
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
                            className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--work-slate,#3E5C76)] text-[10px] font-mono uppercase tracking-[0.14em] text-[var(--work-slate,#3E5C76)] hover:bg-[var(--work-slate,#3E5C76)] hover:text-[#F8F6F1] transition-colors rounded-none"
                          >
                            <span>{linkItem.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ))}
                      </div>
                    )}

                    {/* Visual Aperture Frame */}
                    <VisualAperture
                      visual={exp.visual}
                      indexLabel={exp.index}
                      compact
                    />

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 border border-[var(--work-border,#D6D1C7)] bg-[#EFECE5]/70 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--work-muted,#5C5852)] rounded-none"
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
