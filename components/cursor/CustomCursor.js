"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const TECH_SPRITES = [
  {
    name: "JavaScript",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#F7DF1E"/><path d="M13.5 23.8c0 2.1-1.2 3.1-3.1 3.1-1.7 0-2.7-.9-3.2-1.9l1.8-1.1c.3.6.7 1.1 1.4 1.1.7 0 1.1-.3 1.1-1.3v-6.9h2v7zm4.9 3.1c-2 0-3.3-.9-3.9-2.2l1.8-1c.5.8 1.1 1.4 2.1 1.4.9 0 1.5-.4 1.5-1.1 0-.8-.6-1-1.7-1.5l-.6-.2c-1.7-.7-2.8-1.6-2.8-3.5 0-1.7 1.3-3.1 3.4-3.1 1.5 0 2.5.5 3.3 1.9l-1.8 1.1c-.4-.7-.8-1-1.5-1s-1.1.4-1.1 1c0 .7.4 1 1.4 1.4l.6.2c2 .8 3.1 1.7 3.1 3.6 0 2.1-1.6 3.3-3.8 3.3z" fill="#111"/></svg>`,
  },
  {
    name: "TypeScript",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#3178C6"/><path d="M15.6 17.7h-3v8.8h-2.1v-8.8h-3v-1.8h8.1v1.8zm6.4 8.9c-1.4 0-2.6-.4-3.4-1v-2c.8.7 1.9 1.1 3 1.1 1.1 0 1.7-.4 1.7-1.1 0-.6-.4-1-1.6-1.5l-.8-.3c-1.7-.7-2.5-1.5-2.5-3.1 0-1.7 1.3-2.9 3.4-2.9 1.2 0 2.2.3 3 .7l-.6 1.8c-.7-.4-1.5-.6-2.3-.6-.9 0-1.5.4-1.5 1 0 .6.4.9 1.5 1.4l.8.3c1.8.7 2.7 1.6 2.7 3.2 0 1.9-1.4 3-3.4 3z" fill="#fff"/></svg>`,
  },
  {
    name: "React",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="2.6" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" stroke-width="1.6"><ellipse cx="16" cy="16" rx="12" ry="4.6"/><ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)"/></g></svg>`,
  },
  {
    name: "Next.js",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="#0A0A0A" stroke="#FFFFFF" stroke-width="1.5"/><path d="M11.2 21.8V10.2h2l8.1 10.6V10.2h1.8v11.6h-1.9l-8.1-10.6v10.6h-1.9z" fill="#FFFFFF"/></svg>`,
  },
  {
    name: "HTML",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#E34F26"/><path d="M16 5.2v21.4l7.2-2.6L24.8 5.2H16z" fill="#EF652A"/><path d="M9.5 9.5h13l-.4 3.2h-9l.3 3.1h8.4l-.7 7.2-5.1 1.6-5.1-1.6-.3-3.6h3.2l.2 1.6 2 .6 2-.6.3-2.9H10.2L9.5 9.5z" fill="#fff"/></svg>`,
  },
  {
    name: "CSS",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M5 3h22l-2 22.5L16 29l-9-3.5L5 3z" fill="#1572B6"/><path d="M16 5.2v21.4l7.2-2.6L24.8 5.2H16z" fill="#33A9DC"/><path d="M9.5 9.5h13l-.4 3.2h-9l.3 3.1h8.4l-.7 7.2-5.1 1.6-5.1-1.6-.3-3.6h3.2l.2 1.6 2 .6 2-.6.3-2.9H10.2L9.5 9.5z" fill="#fff"/></svg>`,
  },
];

function subscribeCursorCapable(callback) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getCursorCapableSnapshot() {
  if (typeof window === "undefined") return false;
  const isTouchDevice =
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    navigator.msMaxTouchPoints > 0 ||
    window.matchMedia("(hover: none), (pointer: coarse)").matches;
  return !isTouchDevice;
}

class TechParticle {
  constructor(x, y, image) {
    this.x = x;
    this.y = y;
    this.alpha = 1;
    this.image = image;
    this.size = 22 + Math.random() * 8;
  }

  update() {
    this.y -= 0.4;
    this.alpha -= 0.02;
  }

  draw(ctx) {
    if (this.alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = Math.max(0, this.alpha);
    ctx.drawImage(
      this.image,
      this.x - this.size / 2,
      this.y - this.size / 2,
      this.size,
      this.size
    );
    ctx.restore();
  }
}

export default function CustomCursor() {
  const pointerRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const loadedImagesRef = useRef([]);
  const lastSpawnRef = useRef({ x: -999, y: -999 });
  const rafRef = useRef(null);

  const enabled = useSyncExternalStore(
    subscribeCursorCapable,
    getCursorCapableSnapshot,
    () => false
  );

  const [cursorType, setCursorType] = useState("default");
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const canvas = canvasRef.current;
    const ctx = canvas ? canvas.getContext("2d") : null;

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    if (canvas) {
      resize();
      window.addEventListener("resize", resize);
    }

    // Preload inline SVG Data-URI sprites so there is zero external network dependency
    Promise.all(
      TECH_SPRITES.map(
        ({ name, svg }) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve({ name, image: img });
            img.onerror = () => resolve(null);
            img.src = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
          })
      )
    ).then((results) => {
      if (!cancelled) {
        loadedImagesRef.current = results.filter(Boolean);
      }
    });

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      setHidden(false);

      if (prefersReducedMotion || !loadedImagesRef.current.length) return;

      const dist = Math.hypot(
        clientX - lastSpawnRef.current.x,
        clientY - lastSpawnRef.current.y
      );

      if (dist >= 16) {
        lastSpawnRef.current = { x: clientX, y: clientY };
        const sprite =
          loadedImagesRef.current[
            Math.floor(Math.random() * loadedImagesRef.current.length)
          ];
        if (sprite?.image) {
          particlesRef.current.push(
            new TechParticle(clientX, clientY, sprite.image)
          );
        }
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      const cursorAttr = target.closest("[data-cursor]");
      if (cursorAttr) {
        setCursorType(
          (cursorAttr.getAttribute("data-cursor") || "default").toLowerCase()
        );
      } else if (
        target.closest("a, button, input[type='submit'], [role='button']")
      ) {
        setCursorType("pointer");
      } else {
        setCursorType("default");
      }
    };

    const onMouseLeave = () => setHidden(true);
    const onMouseEnter = () => setHidden(false);

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    const animate = () => {
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const particles = particlesRef.current;
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.update();
          p.draw(ctx);
          if (p.alpha <= 0) {
            particles.splice(i, 1);
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      if (canvas) window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isInteractive = cursorType !== "default";
  const badgeLabel =
    cursorType === "view" ? "View" : cursorType === "drag" ? "Drag" : "";

  return (
    <>
      {/* Tech Cursor Floating Icons Trail Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`fixed inset-0 pointer-events-none z-[9998] transition-opacity duration-300 ${
          hidden ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Rounded Triangular Pointer Cursor */}
      <div
        ref={pointerRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 pointer-events-none z-[10000] will-change-transform transition-opacity duration-200 ${
          hidden ? "opacity-0" : "opacity-100"
        }`}
      >
        <div
          className={`relative -translate-x-[5px] -translate-y-[4px] transition-transform duration-200 ease-out origin-[5px_4px] ${
            isInteractive ? "scale-110" : "scale-100"
          }`}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
          >
            <path
              d="M8.2 4.6C6.6 3.5 4.8 4.7 5.0 6.6L6.4 24.8C6.6 26.8 8.9 27.7 10.4 26.3L14.9 21.6C16.0 20.5 17.4 19.9 19.0 19.9L25.0 19.9C27.0 19.9 27.9 17.5 26.3 16.3Z"
              fill="#0A0A0A"
              stroke="rgba(255, 255, 255, 0.92)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              style={{ paintOrder: "stroke" }}
            />
          </svg>

          {badgeLabel && (
            <span className="absolute left-5 top-5 px-2 py-0.5 bg-[#1A1A1A] text-[#F8F6F1] border border-white/20 text-[9px] font-mono font-bold uppercase tracking-widest whitespace-nowrap">
              {badgeLabel}
            </span>
          )}
        </div>
      </div>
    </>
  );
}
