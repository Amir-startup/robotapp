"use client";

import { useCallback, useState } from "react";

const ORBIT_BADGES = [
  { label: "АЛГЕБРА · 1–2 МЕСТА", color: "#c6f1f7", delay: "0s" },
  { label: "БОКС · 1 РАЗРЯД", color: "#ff5c00", delay: "0.7s" },
  { label: "ШАХМАТЫ · 1 РАЗРЯД", color: "#b8f28a", delay: "1.4s" },
  { label: "ACL & CISCUP", color: "#ff8fe5", delay: "2.1s" },
  { label: "ПРОЕКТ 200+ ЛЮДЕЙ", color: "#cbbcf6", delay: "2.8s" },
];

export function KineticPortfolioSection() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 18;
    const rx = (0.5 - py) * 18;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  }, []);

  return (
    <section
      id="kinetic"
      className="relative w-full bg-[#0b0b0e] text-white border-b border-black/20 overflow-hidden"
    >
      {/* Ambient breathing aurora mesh */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#cbbcf6]/20 blur-[110px] animate-aurora"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 w-[440px] h-[440px] rounded-full bg-[#ff5c00]/20 blur-[120px] animate-aurora"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[420px] h-[420px] rounded-full bg-[#c6f1f7]/15 blur-[110px] animate-aurora"
        style={{ animationDelay: "5s" }}
      />

      {/* Subtle architectural coordinate grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Top HUD bar */}
      <div className="relative z-10 border-b border-white/10 px-6 md:px-10 py-3.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-neutral-400">
        <span className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#b8f28a] animate-pulse" />
          <span>KINETIC STAGE // ПОРТФОЛИО КЬЮПИКА</span>
        </span>
        <span className="hidden sm:inline text-neutral-500">
          3D ORBIT · HOLOGRAPHIC PASS · TW1X
        </span>
      </div>

      {/* Main Kinetic Stage */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        {/* LEFT: Giant Continuously Rotating 3D Seal + Editorial Typography */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-8">
          <div className="relative flex items-center justify-center w-64 h-64 sm:w-80 sm:h-80">
            {/* Outer ambient halo */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#cbbcf6]/25 via-[#ff5c00]/20 to-[#c6f1f7]/25 blur-2xl animate-pulse" />

            {/* Continuously rotating outer circular SVG text: ПОРТФОЛИО КЬЮПИКА */}
            <svg
              viewBox="0 0 260 260"
              className="w-full h-full animate-spin-slow drop-shadow-[0_0_24px_rgba(203,188,246,0.22)]"
            >
              <defs>
                <path
                  id="kineticCupidRing"
                  d="M 130, 130 m -100, 0 a 100,100 0 1,1 200,0 a 100,100 0 1,1 -200,0"
                />
              </defs>
              <circle
                cx="130"
                cy="130"
                r="122"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
              <text
                fill="#ffffff"
                fontSize="13.5"
                fontWeight="600"
                letterSpacing="3.4"
                className="font-mono uppercase"
              >
                <textPath href="#kineticCupidRing" startOffset="0%">
                  ПОРТФОЛИО КЬЮПИКА ★ TW:1X ★ АМИР 14 ЛЕТ ★
                </textPath>
              </text>
            </svg>

            {/* Counter-rotating dashed geometric orbit */}
            <svg
              viewBox="0 0 200 200"
              className="pointer-events-none absolute w-44 h-44 sm:w-52 sm:h-52 animate-spin-reverse"
            >
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="rgba(255, 92, 0, 0.55)"
                strokeWidth="1.2"
                strokeDasharray="6 6"
              />
              <circle cx="100" cy="18" r="3.5" fill="#b8f28a" />
              <circle cx="182" cy="100" r="3.5" fill="#c6f1f7" />
              <circle cx="100" cy="182" r="3.5" fill="#ff8fe5" />
              <circle cx="18" cy="100" r="3.5" fill="#ff5c00" />
            </svg>

            {/* Center 3D Continuously Rotating Title Core */}
            <div className="pointer-events-none absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#1d1d24] to-[#0f0f13] border border-white/25 shadow-[0_0_40px_rgba(203,188,246,0.28)] flex flex-col items-center justify-center text-center px-2 animate-orbit-3d preserve-3d">
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-[#b8f28a]">
                ПОРТФОЛИО
              </span>
              <span className="text-sm sm:text-base font-bold tracking-tight text-white mt-0.5">
                КЬЮПИКА
              </span>
              <span className="font-mono text-[8px] text-[#cbbcf6] mt-1">
                TW:1X // 14
              </span>
            </div>
          </div>

          <div className="space-y-3 max-w-lg">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.05]">
              <span className="inline-block bg-gradient-to-r from-white via-[#cbbcf6] to-[#c6f1f7] bg-clip-text text-transparent">
                Портфолио Кьюпика
              </span>
              <span className="block text-neutral-400 text-xl sm:text-2xl font-normal mt-2">
                Амир «Tw1x» · Код, физика, разряды и лиги
              </span>
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Наведи курсор на голографическую карту справа — она реагирует на угол
              наклона и свет, а эмблема «Портфолио Кьюпика» вращается непрерывно.
            </p>
          </div>
        </div>

        {/* RIGHT: Interactive 3D Tilting Specular Holo-Card + Floating Orbit Pills */}
        <div className="relative flex flex-col items-center justify-center">
          {/* Floating staggered chips around the card */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {ORBIT_BADGES.map((badge) => (
              <span
                key={badge.label}
                style={{
                  animationDelay: badge.delay,
                  borderColor: `${badge.color}55`,
                  color: badge.color,
                }}
                className="animate-float-gentle font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 border bg-white/[0.04] backdrop-blur-xs"
              >
                ● {badge.label}
              </span>
            ))}
          </div>

          {/* Interactive 3D Parallax Card */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: "1100px" }}
            className="w-full max-w-[460px]"
          >
            <div
              style={{
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
                  tilt.active ? 1.02 : 1
                })`,
              }}
              className="relative rounded-xl border border-white/20 bg-gradient-to-br from-[#191920] via-[#121216] to-[#0b0b0e] p-6 sm:p-8 shadow-[0_30px_70px_rgba(0,0,0,0.65)] transition-transform duration-200 ease-out overflow-hidden"
            >
              {/* Moving specular glare following mouse */}
              <div
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(203,188,246,0.28), rgba(198,241,247,0.1) 35%, transparent 70%)`,
                }}
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              />

              {/* Top pass header */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full border border-[#cbbcf6]/50 flex items-center justify-center animate-spin-slow">
                    <span className="w-2 h-2 bg-[#ff5c00]" />
                  </div>
                  <div>
                    <div className="font-mono text-[10px] font-semibold tracking-wider text-white">
                      ПОРТФОЛИО КЬЮПИКА
                    </div>
                    <div className="font-mono text-[9px] text-neutral-400">
                      ID: TW1X-14YO // VERIFIED
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[9px] uppercase px-2 py-0.5 bg-[#b8f28a] text-[#141414] font-bold">
                  ACTIVE
                </span>
              </div>

              {/* Card main stats */}
              <div className="relative z-10 py-6 space-y-4">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    ПРОФИЛЬ
                  </div>
                  <div className="text-2xl font-semibold tracking-tight text-white mt-1">
                    Амир «Tw1x» · 14 лет
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 font-mono text-[10px]">
                  <div className="border border-white/10 bg-white/[0.03] p-3">
                    <div className="text-neutral-400">НАУКА И КОД</div>
                    <div className="text-[#c6f1f7] font-semibold mt-1">
                      Физика · Алгебра · ИКТ
                    </div>
                  </div>
                  <div className="border border-white/10 bg-white/[0.03] p-3">
                    <div className="text-neutral-400">ОЛИМПИАДЫ</div>
                    <div className="text-[#b8f28a] font-semibold mt-1">
                      1–2 места (Алгебра)
                    </div>
                  </div>
                  <div className="border border-white/10 bg-white/[0.03] p-3">
                    <div className="text-neutral-400">СПОРТ</div>
                    <div className="text-[#ff8fe5] font-semibold mt-1">
                      Бокс 1Р · Шахматы 1Р
                    </div>
                  </div>
                  <div className="border border-white/10 bg-white/[0.03] p-3">
                    <div className="text-neutral-400">КИБЕРСПОРТ</div>
                    <div className="text-[#ffd1a6] font-semibold mt-1">
                      ACL · CISCUP (BS)
                    </div>
                  </div>
                </div>
              </div>

              {/* Card bottom bar */}
              <div className="relative z-10 pt-4 border-t border-white/10 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                <span>ПРОЕКТ: 200+ ЛЮДЕЙ · TIKTOK ×2</span>
                <span className="text-[#cbbcf6]">БЕЗ ПИТОМЦА</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Seamless Kinetic Marquee */}
      <div className="relative z-10 border-t border-white/10 bg-white/[0.03] py-3 overflow-hidden">
        <div className="flex w-max animate-marquee font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-300">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
              <span className="text-[#cbbcf6] font-semibold">
                ★ ПОРТФОЛИО КЬЮПИКА
              </span>
              <span>АМИР «TW1X» (14 ЛЕТ)</span>
              <span className="text-[#b8f28a]">ПРОГРАММИРОВАНИЕ И ФИЗИКА</span>
              <span>ОЛИМПИАДЫ 1–2 МЕСТА</span>
              <span className="text-[#ff5c00]">БОКС 1-Й РАЗРЯД</span>
              <span>ШАХМАТЫ 1-Й РАЗРЯД</span>
              <span className="text-[#c6f1f7]">ACL & CISCUP (BLOCK STRIKE)</span>
              <span>ФРИЛАНС-ПРОЕКТ 200+ ЛЮДЕЙ</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
