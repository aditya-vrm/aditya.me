"use client";

import { useEffect, useMemo, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Lightweight GPU-composited pixelated mosaic reveal overlay.
 * Dissolves a 10x6 pixel grid using deterministic cell shading and GSAP randomized stagger.
 * Respects `prefers-reduced-motion: reduce` and cleans up via `gsap.matchMedia()`.
 */
export default function PixelRevealOverlay({
  theme = "dark",
  mode = "scroll",
  triggerKey = 0,
  cols = 10,
  rows = 6,
}) {
  const gridRef = useRef(null);

  const cells = useMemo(() => {
    const total = cols * rows;
    return Array.from({ length: total }, (_, idx) => {
      const hash = ((idx + 1) * 2654435761) % 100;
      let toneClass = "";
      if (hash < 12) {
        toneClass = "bg-[#D97706]";
      } else if (hash < 48) {
        toneClass = theme === "light" ? "bg-[#E2E4EA]" : "bg-[#121216]";
      } else {
        toneClass = theme === "light" ? "bg-[#F9F9FB]" : "bg-[#060608]";
      }
      return { id: idx, toneClass };
    });
  }, [cols, rows, theme]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const tileEls = grid.querySelectorAll("[data-pixel-tile]");
    if (!tileEls.length) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (mode === "mount") {
        gsap.fromTo(
          tileEls,
          { opacity: 1, scale: 1 },
          {
            opacity: 0,
            scale: 0.72,
            duration: 0.36,
            stagger: { amount: 0.55, from: "random" },
            ease: "power2.out",
          }
        );
      } else {
        gsap.fromTo(
          tileEls,
          { opacity: 1, scale: 1 },
          {
            opacity: 0,
            scale: 0.72,
            duration: 0.4,
            stagger: { amount: 0.65, from: "random" },
            ease: "power2.out",
            scrollTrigger: {
              trigger: grid,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    });

    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(tileEls, { opacity: 0 });
    });

    return () => mm.revert();
  }, [mode, triggerKey]);

  return (
    <div
      ref={gridRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
      }}
    >
      {cells.map((cell) => (
        <span
          key={cell.id}
          data-pixel-tile
          className={`block w-full h-full will-change-[opacity,transform] ${cell.toneClass}`}
        />
      ))}
    </div>
  );
}
