"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { WORK_EXPERIENCE } from "@/lib/workExperience";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import DesktopTriptych from "./work/DesktopTriptych";
import MobileAccordion from "./work/MobileAccordion";

function subscribeReducedMotion(callback) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Work({ loaderComplete }) {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollTriggerRef = useRef(null);
  const activeIndexRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );

  // Sync activeIndex state without spamming re-renders on every scroll tick
  const updateActiveIndex = useCallback((nextIdx) => {
    if (nextIdx !== activeIndexRef.current) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !loaderComplete) return;

    const container = sectionRef.current;
    if (!container) return;

    let mm;
    const initTimer = setTimeout(() => {
      mm = gsap.matchMedia();

      // Desktop (>= 768px) with motion allowed: pin & scrub 01 -> 02 -> 03
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const total = WORK_EXPERIENCE.length;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: container,
              start: "top top",
              end: `+=${total * 85}%`,
              scrub: 0.8,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                const nextIdx =
                  p < 1 / 3 ? 0 : p < 2 / 3 ? 1 : total - 1;
                updateActiveIndex(nextIdx);
              },
            },
          });

          scrollTriggerRef.current = tl.scrollTrigger;

          if (progressBarRef.current) {
            tl.fromTo(
              progressBarRef.current,
              { scaleX: 0 },
              { scaleX: 1, ease: "none" },
              0
            );
          }

          return () => {
            scrollTriggerRef.current = null;
          };
        }
      );

      // Refresh ScrollTrigger once fonts and document assets finish settling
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
  }, [loaderComplete, updateActiveIndex]);

  // Click-to-expand + scroll sync on desktop
  const handleSelectSpine = useCallback(
    (index) => {
      const st = scrollTriggerRef.current;

      if (st && !reducedMotion) {
        const targetProgress = index === 0 ? 0.08 : index === 1 ? 0.5 : 0.92;
        const targetY = st.start + (st.end - st.start) * targetProgress;

        if (window.__lenis && typeof window.__lenis.scrollTo === "function") {
          window.__lenis.scrollTo(targetY, { duration: 0.85 });
        } else {
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
        return;
      }

      // Reduced motion or unpinned fallback: direct static tab switch
      updateActiveIndex(index);
    },
    [reducedMotion, updateActiveIndex]
  );

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-label="Work Experience"
      className="relative w-full bg-[var(--work-ivory,#F8F6F1)] border-t border-b border-[var(--work-border,#D6D1C7)] z-10 overflow-hidden"
    >
      <DesktopTriptych
        items={WORK_EXPERIENCE}
        activeIndex={activeIndex}
        onSelectSpine={handleSelectSpine}
        progressBarRef={progressBarRef}
        reducedMotion={reducedMotion}
      />

      <MobileAccordion items={WORK_EXPERIENCE} />
    </section>
  );
}
