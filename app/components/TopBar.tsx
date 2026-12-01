"use client";

import { useEffect, useState } from "react";

export function TopBar() {
  const [timeStr, setTimeStr] = useState<string>("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setTimeStr(
        now.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        })
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-50 h-12 w-full bg-white/95 backdrop-blur-md border-b border-black/10 px-4 md:px-6 flex items-center justify-between text-[11px]">
      <div className="flex items-center gap-3 sm:gap-5">
        <a
          href="#hero"
          className="font-semibold tracking-tight text-sm text-[#141414] flex items-center gap-2 group"
        >
          {/* Continuously rotating mini orbital mark */}
          <svg
            viewBox="0 0 24 24"
            className="w-5 h-5 animate-spin-slow text-[#141414]"
            fill="none"
          >
            <circle
              cx="12"
              cy="12"
              r="9.5"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <path
              d="M12 2.5V21.5M2.5 12H21.5"
              stroke="#ff5c00"
              strokeWidth="1.2"
            />
            <circle cx="12" cy="12" r="2.2" fill="#141414" />
          </svg>
          <span className="flex items-center gap-0.5">
            <span>TW</span>
            <span className="text-neutral-400">:</span>
            <span>1X</span>
          </span>
        </a>

        <a
          href="#kinetic"
          className="hidden sm:inline-flex items-center gap-1.5 border border-black/10 bg-[#fafaf8] px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#141414] hover:bg-[#cbbcf6] transition-colors"
        >
          <span className="inline-block w-2 h-2 border border-[#ff5c00] animate-spin-slow" />
          <span className="font-semibold">ПОРТФОЛИО КЬЮПИКА</span>
        </a>

        <span className="hidden xl:inline-block font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          АМИР · 14 ЛЕТ · {timeStr}
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-5 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
        <a href="#kinetic" className="hover:text-[#141414] transition-colors">
          КЬЮПИК 3D
        </a>
        <a href="#about" className="hover:text-[#141414] transition-colors">
          ОБО МНЕ
        </a>
        <a href="#lab" className="hover:text-[#141414] transition-colors">
          ЛАБ
        </a>
        <a href="#timeline" className="hover:text-[#141414] transition-colors">
          ПУТЬ
        </a>
        <a href="#esports" className="hover:text-[#141414] transition-colors">
          ЛИГИ
        </a>
        <a href="#faq" className="hover:text-[#141414] transition-colors">
          FAQ
        </a>
      </nav>

      <div className="flex items-center gap-2">
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 bg-[#141414] text-white font-mono text-[10px] uppercase tracking-wider px-3 py-1.5 hover:bg-[#ff5c00] transition-colors"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#b8f28a] animate-pulse" />
          <span>СВЯЗАТЬСЯ</span>
        </a>
      </div>
    </header>
  );
}
