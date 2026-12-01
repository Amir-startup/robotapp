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
    <header className="sticky top-0 z-50 h-11 w-full bg-white/95 backdrop-blur-sm border-b border-black/10 px-4 md:px-6 flex items-center justify-between text-[11px]">
      <div className="flex items-center gap-6">
        <a
          href="#hero"
          className="font-semibold tracking-tight text-sm text-[#141414] flex items-center gap-0.5"
        >
          <span>TW</span>
          <span className="text-neutral-400">:</span>
          <span>1X</span>
        </a>
        <span className="hidden lg:inline-block font-mono text-[10px] uppercase tracking-wider text-neutral-400">
          АМИР · 14 ЛЕТ · {timeStr}
        </span>
      </div>

      <nav className="hidden md:flex items-center gap-5 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
        <a href="#about" className="hover:text-[#141414] transition-colors">
          ОБО МНЕ
        </a>
        <a href="#highlights" className="hover:text-[#141414] transition-colors">
          РАЗРЯДЫ
        </a>
        <a href="#manifesto" className="hover:text-[#141414] transition-colors">
          НАВЫКИ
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
          <span className="inline-block w-1.5 h-1.5 bg-[#b8f28a]" />
          <span>СВЯЗАТЬСЯ</span>
        </a>
      </div>
    </header>
  );
}
