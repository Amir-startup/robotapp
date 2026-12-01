"use client";

import { useCallback, useRef, useState } from "react";

interface TrailPill {
  id: number;
  label: string;
  bg: string;
  x: number;
  y: number;
  rotate: number;
}

const SKILL_PILLS = [
  { label: "ПРОГРАММИРОВАНИЕ", bg: "#b8f28a" },
  { label: "ФИЗИКА", bg: "#c6f1f7" },
  { label: "АЛГЕБРА", bg: "#cbbcf6" },
  { label: "ГЕОМЕТРИЯ", bg: "#ffd1a6" },
  { label: "ИНФОРМАТИКА", bg: "#ff8fe5" },
  { label: "БОКС · 1 РАЗРЯД", bg: "#ff5c00" },
  { label: "ШАХМАТЫ · 1 РАЗРЯД", bg: "#b8f28a" },
  { label: "BLOCK STRIKE · ACL", bg: "#c6f1f7" },
  { label: "CISCUP", bg: "#ff8fe5" },
  { label: "ПРОЕКТ 200+ ЛЮДЕЙ", bg: "#cbbcf6" },
  { label: "TIKTOK ×2", bg: "#ffd1a6" },
];

export function InteractiveManifesto() {
  const areaRef = useRef<HTMLDivElement>(null);
  const lastSpawnRef = useRef<{ x: number; y: number; index: number }>({
    x: 0,
    y: 0,
    index: 0,
  });
  const idCounterRef = useRef(0);

  const [trail, setTrail] = useState<TrailPill[]>([
    { id: 1, label: "АЛГЕБРА", bg: "#cbbcf6", x: 24, y: 24, rotate: -4 },
    { id: 2, label: "ФИЗИКА", bg: "#c6f1f7", x: 74, y: 26, rotate: 3 },
    { id: 3, label: "ACL / CISCUP", bg: "#ff8fe5", x: 78, y: 72, rotate: -3 },
    { id: 4, label: "ПРОГРАММИРОВАНИЕ", bg: "#b8f28a", x: 20, y: 74, rotate: 4 },
  ]);

  const [hasInteracted, setHasInteracted] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = areaRef.current?.getBoundingClientRect();
    if (!rect) return;

    const xPx = e.clientX - rect.left;
    const yPx = e.clientY - rect.top;

    const dx = xPx - lastSpawnRef.current.x;
    const dy = yPx - lastSpawnRef.current.y;
    const dist = Math.hypot(dx, dy);

    if (dist < 42) return;

    const nextIdx = (lastSpawnRef.current.index + 1) % SKILL_PILLS.length;
    lastSpawnRef.current = { x: xPx, y: yPx, index: nextIdx };
    idCounterRef.current += 1;

    const pill = SKILL_PILLS[nextIdx];
    const xPct = (xPx / rect.width) * 100;
    const yPct = (yPx / rect.height) * 100;
    const rotate = ((nextIdx % 5) - 2) * 3;

    setHasInteracted(true);
    setTrail((prev) => [
      ...prev.slice(-9),
      {
        id: idCounterRef.current,
        label: pill.label,
        bg: pill.bg,
        x: xPct,
        y: yPct,
        rotate,
      },
    ]);
  }, []);

  return (
    <section id="manifesto" className="w-full bg-white border-b border-black/10">
      {/* Part A: 3x2 Hairline Grid with dark center card & 4 colored corner squares (0:15-0:17) */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 border-b border-black/10">
        {[0, 1, 2, 3, 4, 5].map((cell) => (
          <div
            key={cell}
            className={`min-h-[150px] md:min-h-[210px] p-6 flex items-center justify-center border-black/10 ${
              cell < 3 ? "border-b" : "border-b md:border-b-0"
            } ${cell % 3 !== 2 ? "md:border-r" : ""}`}
          >
            {cell === 3 && (
              <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 text-center">
                <div>14 ЛЕТ · ПОСТОЯННЫЙ РОСТ</div>
                <div className="mt-1">CODE × MATH × SPORTS</div>
              </div>
            )}

            {cell === 4 && (
              <div className="relative bg-[#141414] text-white w-full max-w-[260px] aspect-square p-5 flex flex-col justify-between shadow-lg">
                {/* 4 signature corner color squares */}
                <span className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-[#cbbcf6]" />
                <span className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-[#ff5c00]" />
                <span className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-[#c6f1f7]" />
                <span className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-[#ff8fe5]" />

                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    TW1X // FOCUS
                  </span>
                  <h3 className="text-xl font-medium tracking-tight leading-snug mt-2">
                    Есть задача, проект или турнир?
                    <br />
                    Сделаем сильно.
                  </h3>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center justify-between border-t border-white/15 pt-3 font-mono text-[10px] uppercase tracking-wider text-[#b8f28a] hover:text-white transition-colors"
                >
                  <span>НАПИСАТЬ АМИРУ</span>
                  <span>↗</span>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Part B: Interactive Cursor Trail Manifesto (0:18-0:21) */}
      <div
        ref={areaRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-[420px] md:min-h-[480px] w-full flex flex-col items-center justify-center px-6 py-20 overflow-hidden select-none cursor-crosshair"
      >
        {/* Floating trail pills */}
        {trail.map((pill, i) => (
          <div
            key={pill.id}
            style={{
              left: `${pill.x}%`,
              top: `${pill.y}%`,
              backgroundColor: pill.bg,
              transform: `translate(-50%, -50%) rotate(${pill.rotate}deg)`,
              opacity: hasInteracted ? 0.35 + ((i + 1) / trail.length) * 0.65 : 0.95,
            }}
            className="pointer-events-none absolute z-10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider font-semibold text-[#141414] border border-black/15 shadow-xs transition-opacity duration-300 whitespace-nowrap"
          >
            {pill.label}
          </div>
        ))}

        {/* Centered Manifesto */}
        <div className="relative z-20 max-w-2xl text-center flex flex-col items-center gap-4 pointer-events-none">
          <span className="bg-[#ff8fe5] text-[#141414] font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 font-semibold">
            МОИ ИНТЕРЕСЫ И СКИЛЛЫ
          </span>
          <p className="text-2xl sm:text-3xl lg:text-[34px] font-medium tracking-tight leading-[1.2] text-[#141414]">
            Меня притягивает всё, где есть структура и соревнование: физика, алгебра,
            геометрия, информатика, программирование и командные турниры.
          </p>
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 mt-1">
            ( ДВИГАЙ КУРСОРОМ ПО ЭКРАНУ, ЧТОБЫ УВИДЕТЬ ВСЕ ТЕГИ )
          </span>
        </div>
      </div>
    </section>
  );
}
