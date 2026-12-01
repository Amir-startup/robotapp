"use client";

import { useState } from "react";

interface StackCard {
  id: string;
  tag: string;
  category: string;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  bgClass: string;
  textClass: string;
  accentColor: string;
  visualType: "code" | "boxing" | "chess" | "math" | "freelance" | "esports" | "tiktok";
}

const STACK_CARDS: StackCard[] = [
  {
    id: "tiktok",
    tag: "MEDIA // 07",
    category: "Медиа",
    title: "TikTok · 2 аккаунта & Стримы",
    subtitle: "Начинал стримить, ушёл в соревновательные лиги по рекомендации за скилл",
    badge: "EX-STREAMER",
    href: "#esports",
    bgClass: "bg-[#dcd7ff]",
    textClass: "text-[#141414]",
    accentColor: "#6e44ff",
    visualType: "tiktok",
  },
  {
    id: "freelance",
    tag: "PROJECT // 06",
    category: "Фриланс",
    title: "Проект на 200+ человек",
    subtitle: "Опыт на фрилансе, запуск собственного сообщества и продукта",
    badge: "200+ USERS",
    href: "#about",
    bgClass: "bg-[#f8f8f6]",
    textClass: "text-[#141414]",
    accentColor: "#ff5c00",
    visualType: "freelance",
  },
  {
    id: "chess",
    tag: "INTELLECT // 05",
    category: "Шахматы",
    title: "1 разряд по шахматам",
    subtitle: "Выступления за школу на городских и областных турнирах",
    badge: "RANK 1",
    href: "#highlights",
    bgClass: "bg-[#151517]",
    textClass: "text-white",
    accentColor: "#b8f28a",
    visualType: "chess",
  },
  {
    id: "math",
    tag: "SCIENCE // 04",
    category: "Олимпиады",
    title: "Алгебра, Физика, Геометрия",
    subtitle: "1–2 места на олимпиадах по алгебре и математике · Информатика",
    badge: "1–2 PLACE",
    href: "#about",
    bgClass: "bg-[#ffffff]",
    textClass: "text-[#141414]",
    accentColor: "#0099ff",
    visualType: "math",
  },
  {
    id: "boxing",
    tag: "SPORT // 03",
    category: "Бокс",
    title: "2 место на городе в 12 лет",
    subtitle: "Боевые искусства с детства и присвоенный 1-й разряд по боксу",
    badge: "1 РАЗРЯД",
    href: "#highlights",
    bgClass: "bg-[#ff5c00]",
    textClass: "text-[#141414]",
    accentColor: "#141414",
    visualType: "boxing",
  },
  {
    id: "programming",
    tag: "DEV // 02",
    category: "Программирование",
    title: "Амир «Tw1x» · Код & Физика",
    subtitle: "14 лет. Сейчас полностью сфокусирован на программировании, учёбе и физике",
    badge: "AGE 14",
    href: "#about",
    bgClass: "bg-[#122620]",
    textClass: "text-[#e9fff5]",
    accentColor: "#b8f28a",
    visualType: "code",
  },
  {
    id: "esports",
    tag: "ESPORTS // 01",
    category: "Киберспорт",
    title: "BLOCK STRIKE: ACL & CISCUP",
    subtitle: "Аналог CS2 в Roblox · Призовые места с командой во всех возможных лигах",
    badge: "PRO LEAGUE",
    href: "#esports",
    bgClass: "bg-[#0d0d0f]",
    textClass: "text-white",
    accentColor: "#ff2e2e",
    visualType: "esports",
  },
];

function CardMiniVisual({ card }: { card: StackCard }) {
  switch (card.visualType) {
    case "esports":
      return (
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-1.5 border border-red-500/40 bg-red-500/10 px-2.5 py-1 font-mono text-[10px] text-red-400">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            ACL / CISCUP
          </div>
          <svg viewBox="0 0 40 40" className="w-9 h-9 text-red-500 shrink-0" fill="none">
            <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="20" cy="20" r="3" fill="currentColor" />
            <path d="M20 2v8M20 30v8M2 20h8M30 20h8" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      );
    case "code":
      return (
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#b8f28a] bg-black/30 px-2.5 py-1.5 border border-[#b8f28a]/25">
          <span>const tw1x = &quot;14yo&quot;;</span>
        </div>
      );
    case "boxing":
      return (
        <div className="flex items-center gap-2 font-mono text-[10px] font-semibold bg-black text-white px-2.5 py-1">
          <span>🥈 2 МЕСТО · 1 РАЗРЯД</span>
        </div>
      );
    case "math":
      return (
        <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-700 bg-neutral-100 px-2.5 py-1 border border-black/10">
          <span>f(x) = ∑ α² + Δ</span>
        </div>
      );
    case "chess":
      return (
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#b8f28a] border border-white/15 px-2.5 py-1">
          <span>♞ 1 РАЗРЯД · ОБЛАСТЬ</span>
        </div>
      );
    case "freelance":
      return (
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#141414] bg-[#c6f1f7] px-2.5 py-1 border border-black/10">
          <span>USERS: 200+</span>
        </div>
      );
    case "tiktok":
      return (
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#141414] bg-white/80 px-2.5 py-1 border border-black/10">
          <span>2 TIKTOK ACCS</span>
        </div>
      );
  }
}

export function HeroStack() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeCard =
    hoveredIdx !== null ? STACK_CARDS[hoveredIdx] : STACK_CARDS[STACK_CARDS.length - 1];

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-44px)] w-full bg-[#ededeb] border-b border-black/10 flex flex-col justify-between overflow-hidden px-4 md:px-8 py-6"
    >
      {/* Subtle architectural crosshairs in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.14) 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Top row mobile summary */}
      <div className="relative z-10 flex items-center justify-between md:hidden pb-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            Профиль // Tw1x
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-[#141414]">
            Амир «Tw1x»
          </h1>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider bg-white border border-black/10 px-2.5 py-1">
          7 разделов
        </span>
      </div>

      {/* Main 3-column stage matching the video hero */}
      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-[180px_1fr_180px] lg:grid-cols-[220px_1fr_220px] items-center gap-6 max-w-[1400px] w-full mx-auto">
        {/* Left column label */}
        <div className="hidden md:flex flex-col gap-1 self-center">
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
            {activeCard.category}
          </span>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight text-[#141414] transition-all duration-200">
            Амир «Tw1x»
          </h1>
          <p className="text-xs text-neutral-500 leading-relaxed mt-1 max-w-[190px]">
            14 лет. Код, олимпиадная математика, физика, разряды и лиги.
          </p>
        </div>

        {/* Center 3D Perspective Stack */}
        <div
          className="relative flex flex-col items-center justify-center py-4 md:py-2"
          style={{ perspective: "1200px" }}
        >
          <div className="w-full max-w-[540px] flex flex-col items-center">
            {STACK_CARDS.map((card, idx) => {
              const isHovered = hoveredIdx === idx;
              const isAnyHovered = hoveredIdx !== null;
              const widthPercent = 66 + idx * 5.5;
              const overlapMargin = idx === 0 ? 0 : -26;

              return (
                <a
                  key={card.id}
                  href={card.href}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    width: `${Math.min(widthPercent, 100)}%`,
                    marginTop: `${overlapMargin}px`,
                    zIndex: isHovered ? 40 : idx + 1,
                    transform: isHovered
                      ? "translateY(-14px) scale(1.03) rotateX(0deg)"
                      : isAnyHovered && hoveredIdx !== null && idx > hoveredIdx
                      ? "translateY(12px) rotateX(10deg)"
                      : "rotateX(12deg)",
                  }}
                  className={`group relative block border border-black/15 shadow-[0_12px_30px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out cursor-pointer ${card.bgClass} ${card.textClass}`}
                >
                  {/* Mini browser / window top bar */}
                  <div className="flex items-center justify-between px-3 py-1.5 border-b border-current/10 text-[9px] font-mono uppercase tracking-wider opacity-75">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: card.accentColor }}
                      />
                      <span>{card.tag}</span>
                    </div>
                    <span>{card.badge}</span>
                  </div>

                  {/* Card body */}
                  <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-semibold tracking-tight truncate">
                        {card.title}
                      </h2>
                      <p className="text-[11px] opacity-75 truncate mt-0.5">
                        {card.subtitle}
                      </p>
                    </div>
                    <CardMiniVisual card={card} />
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right column count */}
        <div className="hidden md:flex flex-col items-end text-right self-center">
          <span className="text-sm font-medium text-[#141414]">
            7 направлений
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-1">
            Наведи на карточку ↑
          </span>
        </div>
      </div>

      {/* Bottom edge bar matching the video */}
      <div className="relative z-10 flex items-end justify-between pt-6 max-w-[1400px] w-full mx-auto">
        <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-500 leading-snug">
          <div>АМИР · TW1X · 14 ЛЕТ</div>
          <div>CODE · MATH · PHYSICS · ESPORTS</div>
        </div>

        <a
          href="#about"
          className="inline-flex items-center gap-2 bg-white border border-black/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#141414] hover:bg-[#141414] hover:text-white transition-colors shadow-xs"
        >
          <span className="w-1.5 h-1.5 bg-[#ff5c00]" />
          <span>СМОТРЕТЬ ВСЁ</span>
        </a>
      </div>
    </section>
  );
}
