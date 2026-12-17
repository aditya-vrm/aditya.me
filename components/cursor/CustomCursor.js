"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const LIQUID_COLORS = [
  "#FF0080", // Pink
  "#7928CA", // Purple
  "#0070F3", // Blue
  "#00DFD8", // Cyan
  "#FF4D4D", // Red
  "#FFD700", // Gold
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

export default function CustomCursor() {
  const pointerRef = useRef(null);
  const canvasRef = useRef(null);
  const pointsRef = useRef([]);
  const mouseRef = useRef({
    x: -100,
    y: -100,
    lastX: -100,
    lastY: -100,
    moved: false,
  });
  const rafRef = useRef(null);

  const enabled = useSyncExternalStore(
    subscribeCursorCapable,
    getCursorCapableSnapshot,
    () => false
  );

  const [cursorType, setCursorType] = useState("default"); // default, pointer, view, drag
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (!enabled) return;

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

    const addPoint = (x, y) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.5;
      const color =
        LIQUID_COLORS[Math.floor(Math.random() * LIQUID_COLORS.length)];

      pointsRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        radius: Math.random() * 20 + 10, // Random radius between 10 and 30
        color,
      });
    };

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;

      if (mouseRef.current.x < 0) {
        mouseRef.current.lastX = clientX;
        mouseRef.current.lastY = clientY;
      }

      mouseRef.current.x = clientX;
      mouseRef.current.y = clientY;
      mouseRef.current.moved = true;

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      setHidden(false);
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;

      const cursorAttr = target.closest("[data-cursor]");
      if (cursorAttr) {
        setCursorType(cursorAttr.getAttribute("data-cursor") || "default");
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

        if (!prefersReducedMotion) {
          if (mouseRef.current.moved) {
            const dist = Math.hypot(
              mouseRef.current.x - mouseRef.current.lastX,
              mouseRef.current.y - mouseRef.current.lastY
            );

            if (dist > 0) {
              const steps = Math.min(dist, 20);
              for (let i = 0; i < steps; i += 2) {
                const t = i / steps;
                const x =
                  mouseRef.current.lastX +
                  (mouseRef.current.x - mouseRef.current.lastX) * t;
                const y =
                  mouseRef.current.lastY +
                  (mouseRef.current.y - mouseRef.current.lastY) * t;
                if (Math.random() > 0.5) addPoint(x, y);
              }
            }

            mouseRef.current.lastX = mouseRef.current.x;
            mouseRef.current.lastY = mouseRef.current.y;
            mouseRef.current.moved = false;
          } else {
            mouseRef.current.lastX = mouseRef.current.x;
            mouseRef.current.lastY = mouseRef.current.y;
          }

          for (let i = pointsRef.current.length - 1; i >= 0; i--) {
            const p = pointsRef.current[i];
            p.life -= 0.01;
            p.x += p.vx;
            p.y += p.vy;
            p.radius *= 0.99;

            if (p.life <= 0 || p.radius < 0.5) {
              pointsRef.current.splice(i, 1);
              continue;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.life;
            ctx.fill();
            ctx.globalAlpha = 1;
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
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
      {/* Liquid Gooey Cursor Trail Canvas */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 pointer-events-none z-[9998] overflow-hidden transition-opacity duration-300 ${
          hidden ? "opacity-0" : "opacity-100"
        }`}
      >
        <svg
          aria-hidden="true"
          className="absolute w-0 h-0 pointer-events-none"
        >
          <defs>
            <filter id="liquid-cursor-filter">
              <feGaussianBlur
                in="SourceGraphic"
                stdDeviation="10"
                result="blur"
              />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
                result="goo"
              />
              <feComposite in="SourceGraphic" in2="goo" operator="atop" />
            </filter>
          </defs>
        </svg>
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          style={{ filter: "url(#liquid-cursor-filter)" }}
        />
      </div>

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
