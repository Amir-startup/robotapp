"use client";

import { useEffect, useState } from "react";

const DOCK_ITEMS = [
  { id: "hero", label: "Папки", dot: "#ff5c00" },
  { id: "kinetic", label: "Кьюпик 3D", dot: "#cbbcf6" },
  { id: "about", label: "Досье", dot: "#c6f1f7" },
  { id: "lab", label: "Лаб", dot: "#b8f28a" },
  { id: "timeline", label: "Путь", dot: "#ffd1a6" },
  { id: "esports", label: "Лиги", dot: "#ff8fe5" },
  { id: "faq", label: "FAQ", dot: "#141414" },
];

export function FloatingDock() {
  const [activeId, setActiveId] = useState("hero");
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowDock(window.scrollY > 180);

      for (let i = DOCK_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(DOCK_ITEMS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveId(DOCK_ITEMS[i].id);
            break;
          }
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-400 ${
        showDock
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-8 pointer-events-none"
      }`}
    >
      <nav
        aria-label="Быстрая навигация"
        className="flex items-center gap-1 bg-white/85 backdrop-blur-md border border-black/15 shadow-[0_12px_36px_rgba(0,0,0,0.16)] px-2 py-1.5 rounded-full"
      >
        {DOCK_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full font-mono text-[9px] sm:text-[10px] uppercase tracking-wider transition-all duration-200 hover:-translate-y-0.5 ${
                isActive
                  ? "bg-[#141414] text-white font-semibold"
                  : "text-neutral-600 hover:bg-black/5 hover:text-[#141414]"
              }`}
            >
              <span
                style={{ backgroundColor: item.dot }}
                className="w-1.5 h-1.5 rounded-full shrink-0"
              />
              <span className={isActive ? "inline" : "hidden sm:inline"}>
                {item.label}
              </span>
            </a>
          );
        })}

        <a
          href="#hero"
          aria-label="Наверх"
          className="ml-0.5 w-7 h-7 rounded-full bg-[#fafaf8] border border-black/15 flex items-center justify-center font-mono text-xs text-[#141414] hover:bg-[#ff5c00] hover:text-white transition-colors"
        >
          ↑
        </a>
      </nav>
    </div>
  );
}
