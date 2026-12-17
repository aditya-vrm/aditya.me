"use client";

import { useEffect, useRef } from "react";
import { PROJECTS } from "@/lib/constants";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import {
  HeroLeadPlate,
  StaggeredDuoPlates,
  ClosingAsymmetricSpread,
} from "./archive/ChapterPlate";

export default function Archive({ loaderComplete }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined" || !loaderComplete) return;

    const container = sectionRef.current;
    if (!container) return;

    let mm;
    const initTimer = setTimeout(() => {
      mm = gsap.matchMedia();

      // Animations when user has not requested reduced motion
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Continuous amber SVG connecting line (enters top-center from #work, exits bottom-center into #story)
        const paths = container.querySelectorAll(".archive-connecting-path");
        paths.forEach((p) => {
          const len = p.getTotalLength();
          p.style.strokeDasharray = `${len}px`;
          p.style.strokeDashoffset = `${len}px`;

          gsap.to(p, {
            strokeDashoffset: 0,
            ease: "none",
            scrollTrigger: {
              trigger: container,
              start: "top bottom",
              end: "bottom bottom",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          });
        });

        // 2. Section header rule + title entrance
        const headerRule = container.querySelector("[data-archive-header-rule]");
        if (headerRule) {
          gsap.fromTo(
            headerRule,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.9,
              ease: "power3.out",
              scrollTrigger: {
                trigger: headerRule,
                start: "top 88%",
                once: true,
              },
            }
          );
        }

        const headerItems = container.querySelectorAll("[data-archive-header]");
        if (headerItems.length) {
          gsap.fromTo(
            headerItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.7,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: container,
                start: "top 85%",
                once: true,
              },
            }
          );
        }

        // 3. Per-plate hairline rule draw, shutter-wipe reveal, and staggered text
        const plates = container.querySelectorAll("[data-archive-plate]");
        plates.forEach((plate) => {
          const rule = plate.querySelector("[data-archive-rule]");
          if (rule) {
            gsap.fromTo(
              rule,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: plate,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          }

          const wipes = plate.querySelectorAll("[data-archive-wipe]");
          if (wipes.length) {
            gsap.fromTo(
              wipes,
              { clipPath: "inset(100% 0 0 0)" },
              {
                clipPath: "inset(0% 0 0 0)",
                duration: 0.9,
                stagger: 0.12,
                ease: "power3.inOut",
                scrollTrigger: {
                  trigger: plate,
                  start: "top 84%",
                  once: true,
                },
              }
            );
          }

          const staggers = plate.querySelectorAll("[data-archive-stagger]");
          if (staggers.length) {
            gsap.fromTo(
              staggers,
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.65,
                stagger: 0.06,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: plate,
                  start: "top 84%",
                  once: true,
                },
              }
            );
          }
        });
      });

      // Desktop-only (>= 1024px) scrubbed inner-media parallax & staggered duo opposing drift
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const innerFrames = container.querySelectorAll("[data-archive-parallax]");
        innerFrames.forEach((frame) => {
          gsap.fromTo(
            frame,
            { yPercent: -4, scale: 1.14 },
            {
              yPercent: 4,
              scale: 1.1,
              ease: "none",
              scrollTrigger: {
                trigger: frame,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            }
          );
        });

        const duoPairs = container.querySelectorAll("[data-duo-pair]");
        duoPairs.forEach((pair) => {
          const duoLeft = pair.querySelector("[data-duo-left]");
          const duoRight = pair.querySelector("[data-duo-right]");

          if (duoLeft && duoRight) {
            gsap.fromTo(
              duoLeft,
              { y: 16 },
              {
                y: -16,
                ease: "none",
                scrollTrigger: {
                  trigger: pair,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );

            gsap.fromTo(
              duoRight,
              { y: -22 },
              {
                y: 22,
                ease: "none",
                scrollTrigger: {
                  trigger: pair,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              }
            );
          }
        });
      });

      // Refresh ScrollTrigger positions once fonts and images finish settling
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      } else {
        ScrollTrigger.refresh();
      }
    }, 180);

    const handleWindowLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleWindowLoad);

    return () => {
      clearTimeout(initTimer);
      window.removeEventListener("load", handleWindowLoad);
      if (mm) mm.revert();
    };
  }, [loaderComplete]);

  const total = PROJECTS.length;
  const chapter01 = PROJECTS[0];
  const chapter02 = PROJECTS[1];
  const chapter03 = PROJECTS[2];
  const chapter04 = PROJECTS[3];
  const chapter05 = PROJECTS[4];

  return (
    <section
      ref={sectionRef}
      id="archive"
      aria-label="Selected Projects Archive"
      className="relative w-full bg-[#060608] text-white border-t border-white/10 py-24 lg:py-32 z-10 overflow-x-clip"
    >
      {/* Continuous Amber/Orange (#D97706) Scroll-Drawn Connecting Line (top-center from #work -> bottom-center into #story) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-10 overflow-hidden hidden md:block"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 2400"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            className="archive-connecting-path opacity-30 blur-[3px]"
            d="M 720,0 C 720,180 1280,260 1280,520 C 1280,820 160,960 160,1260 C 160,1560 1280,1720 1280,2020 C 1280,2220 720,2280 720,2400"
            stroke="var(--color-accent, #D97706)"
            strokeWidth="5"
            strokeLinecap="round"
            style={{ vectorEffect: "non-scaling-stroke" }}
          />
          <path
            className="archive-connecting-path"
            d="M 720,0 C 720,180 1280,260 1280,520 C 1280,820 160,960 160,1260 C 160,1560 1280,1720 1280,2020 C 1280,2220 720,2280 720,2400"
            stroke="var(--color-accent, #D97706)"
            strokeWidth="1.75"
            strokeLinecap="round"
            style={{ vectorEffect: "non-scaling-stroke" }}
          />
        </svg>
      </div>

      {/* Main Editorial Container */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <header className="mb-16 lg:mb-24 space-y-5">
          <div
            data-archive-header
            className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.24em]"
          >
            <span className="inline-flex items-center gap-2 text-[#D97706] font-semibold">
              <span className="w-1.5 h-1.5 bg-[#D97706]" />
              SELECTED WORK · 01—0{total}
            </span>
            <span className="text-white/45">
              AI SYSTEMS · FULL STACK · COMPUTER VISION
            </span>
          </div>

          <div
            data-archive-header
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.02]">
              Projects <span className="text-white/45 font-light">Archive</span>.
            </h2>
            <p className="text-xs sm:text-sm text-white/55 max-w-md leading-relaxed font-light">
              Five selected engineering plates spanning AI debugging, demand
              forecasting, conversational RAG, real-time computer vision, and
              developer platforms.
            </p>
          </div>

          {/* Thin Amber Hairline Rule */}
          <div
            data-archive-header-rule
            aria-hidden="true"
            className="w-full h-px bg-[#D97706]/80 origin-left will-change-transform"
          />
        </header>

        {/* 5 Asymmetric Editorial Chapter Plates */}
        <div className="flex flex-col gap-y-24 lg:gap-y-28">
          {chapter01 && <HeroLeadPlate project={chapter01} total={total} />}

          {chapter02 && chapter03 && (
            <StaggeredDuoPlates
              primary={chapter02}
              offset={chapter03}
              total={total}
            />
          )}

          {chapter04 && chapter05 && (
            <ClosingAsymmetricSpread
              fourth={chapter04}
              fifth={chapter05}
              total={total}
            />
          )}
        </div>
      </div>
    </section>
  );
}
