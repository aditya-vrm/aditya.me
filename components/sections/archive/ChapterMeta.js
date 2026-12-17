"use client";

import { ArrowUpRight } from "lucide-react";
import { useMagnetic } from "@/hooks/useMagnetic";

function MagneticCta({ href, label }) {
  const ref = useMagnetic(0.25);

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="View"
      className="group/link relative inline-flex items-center gap-2 min-h-[44px] px-4 py-2 border border-white/15 bg-white/[0.02] text-xs font-mono uppercase tracking-[0.18em] text-white hover:border-[#D97706] hover:text-[#D97706] transition-colors duration-300 rounded-none focus-visible:outline-2 focus-visible:outline-[#D97706] focus-visible:outline-offset-4"
    >
      <span className="relative pb-0.5 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-[#D97706] after:scale-x-0 after:origin-left group-hover/link:after:scale-x-100 after:transition-transform after:duration-300">
        {label}
      </span>
      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 text-[#D97706]" />
    </a>
  );
}

/**
 * Shared editorial typography, stack tags, and CTA links block for Archive plates.
 */
export default function ChapterMeta({
  project,
  total,
  horizontal = false,
}) {
  const hasLinks = Boolean(project.link || project.github);

  if (horizontal) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
        <div className="lg:col-span-7 space-y-3">
          <div
            data-archive-stagger
            className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em]"
          >
            <span className="inline-flex items-center gap-2 text-[#D97706] font-semibold">
              <span className="w-1.5 h-1.5 bg-[#D97706]" />
              CASE {project.index} / 0{total}
            </span>
            <span className="text-white/25">/</span>
            <span className="text-white/60">{project.category}</span>
            <span className="text-white/25">/</span>
            <span className="text-white/45">{project.year}</span>
          </div>

          <h3
            data-archive-stagger
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.1]"
          >
            {project.title}
          </h3>

          <p
            data-archive-stagger
            className="text-sm lg:text-base text-white/70 leading-relaxed max-w-2xl font-light"
          >
            {project.description}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end justify-end gap-4">
          {project.tags && project.tags.length > 0 && (
            <div
              data-archive-stagger
              className="flex flex-wrap lg:justify-end gap-1.5"
            >
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 border border-white/10 bg-white/[0.02] font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 rounded-none"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {hasLinks && (
            <div
              data-archive-stagger
              className="flex flex-wrap items-center gap-3"
            >
              {project.link && (
                <MagneticCta href={project.link} label="Live Demo" />
              )}
              {project.github && (
                <MagneticCta href={project.github} label="GitHub" />
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5 select-text">
      {/* Meta Line */}
      <div
        data-archive-stagger
        className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em]"
      >
        <span className="inline-flex items-center gap-2 text-[#D97706] font-semibold">
          <span className="w-1.5 h-1.5 bg-[#D97706]" />
          CASE {project.index} / 0{total}
        </span>
        <span className="text-white/25">/</span>
        <span className="text-white/60">{project.category}</span>
        <span className="text-white/25">/</span>
        <span className="text-white/45">{project.year}</span>
      </div>

      {/* Title & Subtitle */}
      <div data-archive-stagger className="space-y-1.5">
        <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.12]">
          {project.title}
        </h3>
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
          {project.subtitle}
        </p>
      </div>

      {/* Description */}
      <p
        data-archive-stagger
        className="text-sm lg:text-[15px] text-white/70 leading-relaxed font-light border-l border-[#D97706]/60 pl-4"
      >
        {project.description}
      </p>

      {/* Verified Stack Tags (only rendered when populated) */}
      {project.tags && project.tags.length > 0 && (
        <div data-archive-stagger className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 border border-white/10 bg-white/[0.02] font-mono text-[10px] uppercase tracking-[0.14em] text-white/65 rounded-none"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* CTA Links */}
      {hasLinks ? (
        <div
          data-archive-stagger
          className="flex flex-wrap items-center gap-3 pt-2"
        >
          {project.link && (
            <MagneticCta href={project.link} label="View Project" />
          )}
          {project.github && (
            <MagneticCta href={project.github} label="GitHub" />
          )}
        </div>
      ) : (
        <div data-archive-stagger className="pt-1">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">
            Repository &amp; demo links pending
          </span>
        </div>
      )}
    </div>
  );
}
