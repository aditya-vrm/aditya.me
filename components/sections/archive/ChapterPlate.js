"use client";

import PlateMedia from "./PlateMedia";
import ChapterMeta from "./ChapterMeta";

/**
 * Renders an individual asymmetric editorial chapter plate based on `layoutVariant`,
 * or pairs `duo-primary` (02) and `duo-offset` (03) cleanly on a 12-column grid.
 */
export function HeroLeadPlate({ project, total }) {
  const hasDetailInsets =
    Array.isArray(project.detailImages) && project.detailImages.length > 0;

  return (
    <article
      data-archive-plate
      className="relative pt-8 lg:pt-10"
    >
      {/* Top hairline rule drawn on scroll */}
      <div
        data-archive-rule
        aria-hidden="true"
        className="w-full h-px bg-white/15 mb-8 lg:mb-12 origin-left will-change-transform"
      />

      {/* Oversized low-contrast ghost numeral 01 */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute -top-6 right-0 font-display font-black tracking-tighter leading-[0.8] text-[13rem] xl:text-[16rem] text-white/[0.05] z-0"
      >
        {project.index}
      </span>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left 7 columns: Primary wide plate + optional cropped detail inset */}
        <div className="lg:col-span-7 space-y-5">
          <PlateMedia
            src={project.image}
            alt={project.imageAlt}
            href={project.link || project.github}
            aspectClass="aspect-[16/10]"
            slotIndex={project.index}
            slotTitle={project.title}
            slotNote="// TODO: Add Error Debug App screenshot under public/images/projects/"
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
          />

          {/* Detail inset slot: only rendered when detailImages is populated (hides empty extra box cleanly) */}
          {hasDetailInsets && (
            <div className="w-[72%] sm:w-[58%] ml-auto">
              <PlateMedia
                src={project.detailImages[0].src}
                alt={project.detailImages[0].alt || `${project.title} detail`}
                href={project.link || project.github}
                aspectClass="aspect-[16/9]"
                slotIndex={`${project.index}.A`}
                slotTitle={project.detailImages[0].caption || "Detail Trace"}
                sizes="(max-width: 1024px) 70vw, 32vw"
              />
            </div>
          )}
        </div>

        {/* Right 5 columns: Editorial metadata */}
        <div className="lg:col-span-5 lg:pt-4">
          <ChapterMeta project={project} total={total} />
        </div>
      </div>
    </article>
  );
}

export function StaggeredDuoPlates({ primary, offset, total }) {
  const hasPrimaryDetails =
    Array.isArray(primary.detailImages) && primary.detailImages.length > 0;

  return (
    <div
      data-duo-pair
      className="grid grid-cols-1 lg:grid-cols-12 gap-y-20 lg:gap-y-0 lg:gap-x-12 items-start"
    >
      {/* Chapter 02 — 7 columns starting higher */}
      <article
        data-archive-plate
        data-duo-left
        className="lg:col-span-7 pt-8 lg:pt-10 will-change-transform"
      >
        <div
          data-archive-rule
          aria-hidden="true"
          className="w-full h-px bg-white/15 mb-8 origin-left will-change-transform"
        />

        <div className="space-y-6">
          <div className="relative space-y-5">
            <PlateMedia
              src={primary.image}
              alt={primary.imageAlt}
              href={primary.link || primary.github}
              aspectClass="aspect-[16/10]"
              slotIndex={primary.index}
              slotTitle={primary.title}
              slotNote="// TODO: Add Smart AI Supply Chain screenshot under public/images/projects/"
              sizes="(max-width: 1024px) 100vw, 56vw"
            />

            {/* Detail inset slot: hidden gracefully until detailImages is populated */}
            {hasPrimaryDetails && (
              <div className="w-[65%] ml-auto">
                <PlateMedia
                  src={primary.detailImages[0].src}
                  alt={primary.detailImages[0].alt || `${primary.title} forecast curve`}
                  href={primary.link || primary.github}
                  aspectClass="aspect-[16/9]"
                  slotIndex={`${primary.index}.A`}
                  slotTitle={primary.detailImages[0].caption || "Forecast Curve"}
                  sizes="(max-width: 1024px) 65vw, 30vw"
                />
              </div>
            )}
          </div>

          <ChapterMeta project={primary} total={total} />
        </div>
      </article>

      {/* Chapter 03 — 5 columns offset downward with opposing vertical parallax */}
      <article
        data-archive-plate
        data-duo-right
        className="lg:col-span-5 lg:mt-28 pt-8 lg:pt-10 will-change-transform"
      >
        <div
          data-archive-rule
          aria-hidden="true"
          className="w-full h-px bg-white/15 mb-8 origin-left will-change-transform"
        />

        <div className="space-y-6">
          <PlateMedia
            src={offset.image}
            alt={offset.imageAlt}
            href={offset.link || offset.github}
            aspectClass="aspect-[16/10] lg:aspect-[4/5]"
            slotIndex={offset.index}
            slotTitle={offset.title}
            sizes="(max-width: 1024px) 100vw, 40vw"
          />

          <ChapterMeta project={offset} total={total} />
        </div>
      </article>
    </div>
  );
}

export function ClosingAsymmetricSpread({ fourth, fifth, total }) {
  const customDetails =
    Array.isArray(fifth.detailImages) && fifth.detailImages.length > 0
      ? fifth.detailImages.slice(0, 2)
      : null;

  const mosaicDetails = customDetails || [
    {
      src: fifth.image,
      alt: `${fifth.title} feed and code fragment detail`,
      objectPosition: "82% 20%",
      cropZoom: true,
    },
    {
      src: fifth.image,
      alt: `${fifth.title} collaboration interface detail`,
      objectPosition: "18% 82%",
      cropZoom: true,
    },
  ];

  return (
    <div
      data-duo-pair
      className="grid grid-cols-1 lg:grid-cols-12 gap-y-20 lg:gap-y-0 lg:gap-x-12 items-start"
    >
      {/* Chapter 04 — 5 columns offset downward (mirrors 02/03 asymmetry in reverse) */}
      <article
        data-archive-plate
        data-duo-left
        className="lg:col-span-5 lg:mt-20 pt-8 lg:pt-10 will-change-transform"
      >
        <div
          data-archive-rule
          aria-hidden="true"
          className="w-full h-px bg-white/15 mb-8 origin-left will-change-transform"
        />

        <div className="space-y-6">
          <PlateMedia
            src={fourth.image}
            alt={fourth.imageAlt}
            video={fourth.video}
            href={fourth.link || fourth.github}
            aspectClass="aspect-[16/9]"
            slotIndex={fourth.index}
            slotTitle={fourth.title}
            sizes="(max-width: 1024px) 100vw, 40vw"
          />

          <ChapterMeta project={fourth} total={total} />
        </div>
      </article>

      {/* Chapter 05 — 7 columns starting higher with multi-crop mosaic */}
      <article
        data-archive-plate
        data-duo-right
        className="lg:col-span-7 pt-8 lg:pt-10 will-change-transform"
      >
        <div
          data-archive-rule
          aria-hidden="true"
          className="w-full h-px bg-white/15 mb-8 origin-left will-change-transform"
        />

        <div className="space-y-6">
          <div className="space-y-4">
            <PlateMedia
              src={fifth.image}
              alt={fifth.imageAlt}
              href={fifth.link || fifth.github}
              aspectClass="aspect-[16/10]"
              slotIndex={fifth.index}
              slotTitle={fifth.title}
              sizes="(max-width: 1024px) 100vw, 56vw"
            />

            {fifth.image && (
              <div className="grid grid-cols-2 gap-4">
                {mosaicDetails.map((tile, idx) => (
                  <PlateMedia
                    key={idx}
                    src={tile.src}
                    alt={tile.alt}
                    href={fifth.link || fifth.github}
                    aspectClass="aspect-[16/10]"
                    objectPosition={tile.objectPosition || "center"}
                    cropZoom={Boolean(tile.cropZoom)}
                    slotIndex={`${fifth.index}.${idx + 1}`}
                    slotTitle={fifth.title}
                    sizes="(max-width: 1024px) 48vw, 28vw"
                  />
                ))}
              </div>
            )}
          </div>

          <ChapterMeta project={fifth} total={total} />
        </div>
      </article>
    </div>
  );
}
