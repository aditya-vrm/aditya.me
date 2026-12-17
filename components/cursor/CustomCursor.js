"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const FIRE_CONFIG = {
  count: 5,
  rise: 2,
  size: 4,
  pointerAnim: true,
  pointerAlpha: 0.35,
  pointerSizeMult: 1.5,
  clickAnim: true,
  clickEmberCount: 25,
};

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

function isOverInteractive(x, y) {
  if (typeof document === "undefined") return false;
  return document.elementsFromPoint(x, y).some((el) => {
    if (!el) return false;
    if (["BUTTON", "INPUT", "A", "LABEL"].includes(el.tagName)) return true;
    if (el.getAttribute?.("role") === "button") return true;
    if (el.hasAttribute?.("data-cursor")) return true;
    return (
      el.classList?.contains("btn") ||
      el.classList?.contains("demo-custom-select-trigger") ||
      el.classList?.contains("demo-check-label")
    );
  });
}

class FlameParticle {
  constructor(x, y, { rise, size }) {
    this.x = x + (Math.random() - 0.5) * 8;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 1.8;
    this.vy = -(Math.random() * rise + 1.2);
    this.life = 1;
    this.decay = Math.random() * 0.028 + 0.016;
    this.size = Math.random() * size + 4;
    this.isEmber = false;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.isEmber) {
      this.vy += 0.06;
    } else {
      this.vx += (Math.random() - 0.5) * 0.35;
    }
    this.life -= this.decay;
    this.size *= 0.968;
  }

  draw(ctx, isPointer) {
    const {
      pointerAnim,
      pointerAlpha,
      pointerSizeMult,
    } = FIRE_CONFIG;

    const hue =
      this.life > 0.55
        ? 42 + (1 - this.life) * 22
        : this.life > 0.2
          ? 12
          : 0;
    const sat =
      this.life > 0.2 ? 100 : Math.max(0, (this.life / 0.2) * 40);
    const light = this.life > 0.2 ? 52 + this.life * 18 : 35;

    ctx.save();
    let alpha = Math.max(0, this.life * 0.92);
    let radius = Math.max(0.1, this.size);

    if (pointerAnim && isPointer && !this.isEmber) {
      alpha *= pointerAlpha;
      radius *= pointerSizeMult;
    }

    ctx.globalAlpha = alpha;
    ctx.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
    ctx.shadowColor = `hsl(${hue}, 100%, 55%)`;
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(this.x, this.y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

export default function CustomCursor() {
  const pointerRef = useRef(null);
  const canvasRef = useRef(null);
  const flamesRef = useRef([]);
  const mouseRef = useRef({
    x: -100,
    y: -100,
    active: false,
  });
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

    const onMouseMove = (e) => {
      const { clientX, clientY } = e;
      mouseRef.current.x = clientX;
      mouseRef.current.y = clientY;
      mouseRef.current.active = true;

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
      }

      setHidden(false);
    };

    const onClick = (e) => {
      if (prefersReducedMotion || !FIRE_CONFIG.clickAnim) return;
      const clickX = e.clientX;
      const clickY = e.clientY;
      for (let i = 0; i < FIRE_CONFIG.clickEmberCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4.5 + 2;
        const ember = new FlameParticle(clickX, clickY, FIRE_CONFIG);
        ember.vx = Math.cos(angle) * speed;
        ember.vy = Math.sin(angle) * speed - 1;
        ember.decay = Math.random() * 0.035 + 0.015;
        ember.size = Math.random() * 5 + 3;
        ember.isEmber = true;
        flamesRef.current.push(ember);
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

    const onMouseLeave = () => {
      mouseRef.current.active = false;
      setHidden(true);
    };

    const onMouseEnter = () => {
      setHidden(false);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("click", onClick, { passive: true });
    window.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    const loop = () => {
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        if (!prefersReducedMotion) {
          const { x, y, active } = mouseRef.current;
          const isPointer =
            FIRE_CONFIG.pointerAnim && active && isOverInteractive(x, y);

          if (active) {
            for (let i = 0; i < FIRE_CONFIG.count; i++) {
              flamesRef.current.push(new FlameParticle(x, y, FIRE_CONFIG));
            }
          }

          flamesRef.current = flamesRef.current.filter((p) => p.life > 0);
          for (let i = 0; i < flamesRef.current.length; i++) {
            const p = flamesRef.current[i];
            p.update();
            p.draw(ctx, isPointer);
          }
        }
      }

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (canvas) window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("click", onClick);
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
      {/* Fire Trail Cursor Canvas */}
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
