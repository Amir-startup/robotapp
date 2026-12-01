"use client";

import { useEffect, useState } from "react";

const FOOTER_PALETTES = [
  { name: "CYAN", bg: "#c6f1f7", watermark: "rgba(20, 20, 20, 0.12)" },
  { name: "ORANGE", bg: "#ff5c00", watermark: "rgba(20, 20, 20, 0.16)" },
  { name: "LAVENDER", bg: "#cbbcf6", watermark: "rgba(20, 20, 20, 0.12)" },
];

export function PaletteFooter() {
  const [paletteIdx, setPaletteIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPaletteIdx((prev) => (prev + 1) % FOOTER_PALETTES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  const current = FOOTER_PALETTES[paletteIdx];

  return (
    <footer
      style={{ backgroundColor: current.bg }}
      className="relative w-full text-[#141414] transition-colors duration-700 overflow-hidden px-6 md:px-10 pt-10 pb-8 min-h-[420px] flex flex-col justify-between"
    >
      {/* Top interactive palette switcher + columns */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-black/10">
          <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-wider font-semibold">
            <span className="inline-block w-3 h-3 border border-[#141414] animate-spin-slow" />
            <span>ПОРТФОЛИО КЬЮПИКА // АМИР «TW1X»</span>
          </div>

          <div className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider">
            <span className="mr-1 opacity-70">ТЕМА ФУТЕРА:</span>
            {FOOTER_PALETTES.map((p, idx) => (
              <button
                key={p.name}
                type="button"
                onClick={() => setPaletteIdx(idx)}
                className={`px-2 py-1 border border-black/20 cursor-pointer transition-colors ${
                  idx === paletteIdx
                    ? "bg-[#141414] text-white"
                    : "bg-white/40 hover:bg-white/70 text-[#141414]"
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Footer Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 font-mono text-[10px] uppercase tracking-wider">
          <div className="space-y-2">
            <div className="opacity-60 mb-3">НАВИГАЦИЯ</div>
            <div>
              <a href="#hero" className="hover:underline">
                ГЛАВНАЯ (ПАПКИ)
              </a>
            </div>
            <div>
              <a href="#kinetic" className="hover:underline">
                ПОРТФОЛИО КЬЮПИКА 3D
              </a>
            </div>
            <div>
              <a href="#about" className="hover:underline">
                ОБО МНЕ
              </a>
            </div>
            <div>
              <a href="#esports" className="hover:underline">
                ЛИГИ BLOCK STRIKE
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <div className="opacity-60 mb-3">ДОСТИЖЕНИЯ</div>
            <div>БОКС · 2 МЕСТО (12 ЛЕТ)</div>
            <div>БОКС · 1 РАЗРЯД</div>
            <div>ШАХМАТЫ · 1 РАЗРЯД</div>
            <div>ОЛИМПИАДЫ · 1–2 МЕСТА</div>
          </div>

          <div className="space-y-2">
            <div className="opacity-60 mb-3">ФОКУС И ПРОЕКТЫ</div>
            <div>ПРОГРАММИРОВАНИЕ</div>
            <div>ФИЗИКА И ИНФОРМАТИКА</div>
            <div>АЛГЕБРА И ГЕОМЕТРИЯ</div>
            <div>ФРИЛАНС · 200+ ЛЮДЕЙ</div>
          </div>

          <div className="space-y-2">
            <div className="opacity-60 mb-3">ЛИГИ И МЕДИА</div>
            <div>ACL · CISCUP</div>
            <div>ВСЕ ВОЗМОЖНЫЕ ЛИГИ</div>
            <div>TIKTOK · 2 АККАУНТА</div>
            <div>ПИТОМЦА НЕТ</div>
          </div>
        </div>
      </div>

      {/* Bottom bar + giant TW:1X watermark */}
      <div className="relative z-10 max-w-[1400px] w-full mx-auto flex items-end justify-between pt-8">
        <div className="font-mono text-[10px] uppercase tracking-wider opacity-75">
          <div>ПОРТФОЛИО КЬЮПИКА · 14 ЛЕТ · АМИР · TW1X</div>
          <div className="mt-1">BUILT IN NEXT.JS 16</div>
        </div>

        <div
          aria-hidden="true"
          style={{ color: current.watermark }}
          className="font-semibold tracking-tighter leading-none select-none text-[64px] sm:text-[110px] md:text-[150px] -mb-3 -mr-1"
        >
          TW:1X
        </div>
      </div>
    </footer>
  );
}
