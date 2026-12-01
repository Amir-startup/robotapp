"use client";

import { useEffect, useState } from "react";

export function AmbientEffects() {
  const [scrollPct, setScrollPct] = useState(0);
  const [cursor, setCursor] = useState({
    x: -100,
    y: -100,
    visible: false,
    hoveringInteractive: false,
  });

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, (window.scrollY / max) * 100)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, input, textarea, [role='button']")
      );
      setCursor({
        x: e.clientX,
        y: e.clientY,
        visible: true,
        hoveringInteractive: isInteractive,
      });
    };

    const onLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      {/* Top gradient reading progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] pointer-events-none bg-transparent"
      >
        <div
          style={{ width: `${scrollPct}%` }}
          className="h-full bg-gradient-to-r from-[#ff5c00] via-[#cbbcf6] to-[#b8f28a] transition-[width] duration-75"
        />
      </div>

      {/* Smooth magnetic outer cursor ring (desktop fine pointer only) */}
      {cursor.visible && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0) translate(-50%, -50%) scale(${
              cursor.hoveringInteractive ? 1.55 : 1
            })`,
          }}
          className={`pointer-events-none fixed top-0 left-0 z-[55] hidden md:flex items-center justify-center rounded-full border transition-[transform,border-color,background-color] duration-150 ease-out ${
            cursor.hoveringInteractive
              ? "w-9 h-9 border-[#ff5c00]/70 bg-[#ff5c00]/10"
              : "w-7 h-7 border-black/25 bg-white/10 backdrop-blur-[1px]"
          }`}
        >
          <span className="w-1 h-1 rounded-full bg-[#ff5c00]" />
        </div>
      )}
    </>
  );
}
