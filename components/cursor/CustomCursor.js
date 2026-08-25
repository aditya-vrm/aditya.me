"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const labelRef = useRef(null);
  const [cursorType, setCursorType] = useState("default"); // default, pointer, view, drag
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Detect touch device to disable custom cursor
    const isTouch = () => {
      return (
        "ontouchstart" in window ||
        navigator.maxTouchPoints > 0 ||
        navigator.msMaxTouchPoints > 0
      );
    };

    if (isTouch()) {
      return; // Do not mount cursor elements or track position
    }

    setHidden(false);

    // Initial position setters
    const dot = dotRef.current;
    const ring = ringRef.current;

    // Set GSAP centering coordinates to 0, since CSS absolute translate centers children
    gsap.set(dot, { xPercent: 0, yPercent: 0 });
    gsap.set(ring, { xPercent: 0, yPercent: 0 });

    // Quick setters for smooth animations
    const xDot = gsap.quickTo(dot, "x", { duration: 0.1, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.1, ease: "power3.out" });

    const xRing = gsap.quickTo(ring, "x", { duration: 0.4, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.4, ease: "power3.out" });

    const onMouseMove = (e) => {
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);
    };

    // Detect hover targets to update cursor style
    const onMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      // Check for specific data-cursor attributes
      const cursorAttr = target.closest("[data-cursor]");
      if (cursorAttr) {
        setCursorType(cursorAttr.getAttribute("data-cursor"));
      } else if (target.closest("a, button, input[type='submit'], [role='button']")) {
        setCursorType("pointer");
      } else {
        setCursorType("default");
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", onMouseOver);

    // Hide/show cursor when leaving/entering window
    const onMouseLeave = () => setHidden(true);
    const onMouseEnter = () => setHidden(false);

    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, []);

  // Determine styling based on hover type
  let ringClasses = "";
  let dotClasses = "";
  let labelText = "";
  let showBrackets = true;

  if (cursorType === "pointer") {
    // Large, rotated bracket frame with no fill
    ringClasses = "w-12 h-12 text-accent rotate-90 scale-100";
    dotClasses = "scale-0 opacity-0";
  } else if (cursorType === "view") {
    // Glassmorphic filled square container for text
    ringClasses = "w-16 h-16 bg-accent border border-accent rounded-none rotate-45 scale-100 shadow-lg shadow-accent/20";
    dotClasses = "scale-0 opacity-0";
    labelText = "View";
    showBrackets = false; // Hide corner brackets, display solid diamond instead
  } else if (cursorType === "drag") {
    // Darker glassmorphic filled square container
    ringClasses = "w-16 h-16 bg-foreground border border-foreground rounded-none -rotate-45 scale-100 shadow-lg shadow-black/25";
    dotClasses = "scale-0 opacity-0";
    labelText = "Drag";
    showBrackets = false; // Hide corner brackets, display solid diamond instead
  } else {
    // Default: Small, subtle bracket frame and diamond inner pointer
    ringClasses = "w-6 h-6 text-accent/60 rotate-0 scale-100";
    dotClasses = "scale-100 opacity-100";
  }

  return (
    <div 
      className={`fixed inset-0 pointer-events-none z-[9999] mix-blend-normal transition-opacity duration-300 ${
        hidden ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Outer Ring / Bracket Reticle */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none"
      >
        <div
          className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out flex items-center justify-center ${ringClasses}`}
        >
          {showBrackets ? (
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-full"
            >
              {/* Top-left corner */}
              <path
                d="M 6 2 L 2 2 L 2 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Top-right corner */}
              <path
                d="M 18 2 L 22 2 L 22 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Bottom-left corner */}
              <path
                d="M 6 22 L 2 22 L 2 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Bottom-right corner */}
              <path
                d="M 18 22 L 22 22 L 22 18"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </div>

        {/* Floating upright text label */}
        {labelText && (
          <span
            className={`absolute -translate-x-1/2 -translate-y-1/2 text-[9px] uppercase font-bold tracking-wider text-background z-10 transition-all duration-300 ${
              cursorType === "view" || cursorType === "drag"
                ? "opacity-100 scale-100"
                : "opacity-0 scale-50"
            }`}
          >
            {labelText}
          </span>
        )}
      </div>

      {/* Inner Dot / Diamond */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 pointer-events-none"
      >
        <div
          className={`absolute -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-accent rotate-45 transition-all duration-300 ease-out ${dotClasses}`}
        />
      </div>
    </div>
  );
}
