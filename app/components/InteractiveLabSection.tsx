"use client";

import { useEffect, useRef, useState } from "react";
import { MiniShooterTile } from "./MiniShooterTile";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

const COLORS = ["#cbbcf6", "#c6f1f7", "#b8f28a", "#ff5c00", "#ff8fe5"];

function PhysicsGeometryCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const gravityRef = useRef(false);
  const [gravityOn, setGravityOn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const initParticles = (w: number, h: number) => {
      const list: Particle[] = [];
      for (let i = 0; i < 18; i++) {
        list.push({
          x: ((i * 53) % Math.max(w - 40, 100)) + 20,
          y: ((i * 37) % Math.max(h - 40, 100)) + 20,
          vx: ((i % 2 === 0 ? 1 : -1) * (0.9 + (i % 4) * 0.35)),
          vy: ((i % 3 === 0 ? 1 : -1) * (0.8 + (i % 3) * 0.35)),
          r: 4 + (i % 4) * 2,
          color: COLORS[i % COLORS.length],
        });
      }
      particlesRef.current = list;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (particlesRef.current.length === 0) {
        initParticles(rect.width, rect.height);
      }
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const step = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      const list = particlesRef.current;
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        if (gravityRef.current) {
          p.vy += 0.14;
        }

        if (mouseRef.current.active) {
          const dx = p.x - mouseRef.current.x;
          const dy = p.y - mouseRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 110) {
            const force = (110 - dist) / 110;
            p.vx += (dx / dist) * force * 0.6;
            p.vy += (dy / dist) * force * 0.6;
          }
        }

        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x - p.r < 0) {
          p.x = p.r;
          p.vx = Math.abs(p.vx) * 0.94;
        } else if (p.x + p.r > w) {
          p.x = w - p.r;
          p.vx = -Math.abs(p.vx) * 0.94;
        }

        if (p.y - p.r < 0) {
          p.y = p.r;
          p.vy = Math.abs(p.vy) * 0.94;
        } else if (p.y + p.r > h) {
          p.y = h - p.r;
          p.vy = -Math.abs(p.vy) * (gravityRef.current ? 0.82 : 0.94);
        }
      }

      // Draw geometry connection mesh
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i];
          const b = list[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 105) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${(1 - d / 105) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles
      for (let i = 0; i < list.length; i++) {
        const p = list[i];
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const triggerImpulse = () => {
    particlesRef.current.forEach((p, idx) => {
      p.vx += (idx % 2 === 0 ? 1 : -1) * (2.5 + (idx % 3));
      p.vy -= 3.5 + (idx % 4);
    });
  };

  const toggleGravity = () => {
    const next = !gravityOn;
    gravityRef.current = next;
    setGravityOn(next);
  };

  return (
    <div className="relative flex flex-col justify-between bg-[#101116] text-white border border-black/15 p-5 sm:p-6 overflow-hidden min-h-[340px]">
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#c6f1f7]">
            ФИЗИКА + ГЕОМЕТРИЯ // СИМУЛЯЦИЯ
          </span>
          <h3 className="text-lg font-semibold tracking-tight mt-0.5">
            Интерактивное поле частиц
          </h3>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[9px]">
          <button
            type="button"
            onClick={toggleGravity}
            className={`px-2.5 py-1 border cursor-pointer transition-colors ${
              gravityOn
                ? "bg-[#b8f28a] text-[#141414] border-[#b8f28a] font-semibold"
                : "border-white/20 text-neutral-300 hover:border-white"
            }`}
          >
            G: {gravityOn ? "9.8 м/с²" : "0"}
          </button>
          <button
            type="button"
            onClick={triggerImpulse}
            className="px-2.5 py-1 bg-[#ff5c00] text-[#141414] font-semibold cursor-pointer hover:bg-[#ff7a33] transition-colors"
          >
            + ИМПУЛЬС
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          mouseRef.current = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
            active: true,
          };
        }}
        onMouseLeave={() => {
          mouseRef.current.active = false;
        }}
        className="w-full h-52 my-3 rounded border border-white/10 bg-black/40 cursor-crosshair"
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-neutral-400">
        <span>ДВИГАЙ МЫШКОЙ ПО ПОЛЮ — ЧАСТИЦЫ РЕАГИРУЮТ</span>
        <span className="text-[#cbbcf6]">F = m·a · Δp = F·Δt</span>
      </div>
    </div>
  );
}

function InteractiveChessTile() {
  const [knightPos, setKnightPos] = useState<[number, number]>([2, 1]);
  const [moves, setMoves] = useState(0);

  const isLegalKnightMove = (r: number, c: number) => {
    const dr = Math.abs(r - knightPos[0]);
    const dc = Math.abs(c - knightPos[1]);
    return (dr === 2 && dc === 1) || (dr === 1 && dc === 2);
  };

  return (
    <div className="flex flex-col justify-between bg-[#fafaf8] border border-black/15 p-5 sm:p-6 min-h-[340px]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">
            ШАХМАТЫ // 1-Й РАЗРЯД
          </span>
          <h3 className="text-lg font-semibold tracking-tight text-[#141414] mt-0.5">
            Интерактивный ход конём
          </h3>
        </div>
        <button
          type="button"
          onClick={() => {
            setKnightPos([2, 1]);
            setMoves(0);
          }}
          className="font-mono text-[9px] uppercase px-2 py-1 border border-black/15 bg-white hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
        >
          СБРОС
        </button>
      </div>

      {/* 5x5 interactive chessboard */}
      <div className="my-4 mx-auto grid grid-cols-5 border border-black/25 shadow-sm">
        {Array.from({ length: 25 }).map((_, i) => {
          const r = Math.floor(i / 5);
          const c = i % 5;
          const isDark = (r + c) % 2 === 1;
          const isKnight = r === knightPos[0] && c === knightPos[1];
          const canMove = isLegalKnightMove(r, c);

          return (
            <button
              key={`${r}-${c}`}
              type="button"
              onClick={() => {
                if (canMove) {
                  setKnightPos([r, c]);
                  setMoves((m) => m + 1);
                }
              }}
              className={`w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-xl transition-all duration-200 ${
                isKnight
                  ? "bg-[#cbbcf6] text-[#141414] scale-105 z-10 shadow-inner"
                  : canMove
                  ? "bg-[#b8f28a] hover:bg-[#9ee86a] cursor-pointer"
                  : isDark
                  ? "bg-[#1d1e22] text-white"
                  : "bg-[#f3efe6] text-[#141414]"
              }`}
            >
              {isKnight ? "♞" : canMove ? <span className="w-2 h-2 rounded-full bg-black/40" /> : null}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-neutral-500">
        <span>НАЖИМАЙ НА ЗЕЛЁНЫЕ КЛЕТКИ</span>
        <span className="text-[#141414] font-semibold">ХОДОВ: {moves}</span>
      </div>
    </div>
  );
}

function BoxingReactionTile() {
  const [hits, setHits] = useState(0);
  const [pulse, setPulse] = useState(false);

  const handleHit = () => {
    setHits((h) => h + 1);
    setPulse(true);
    setTimeout(() => setPulse(false), 180);
  };

  return (
    <div className="flex flex-col justify-between bg-[#ff5c00] text-[#141414] border border-black/15 p-5 sm:p-6 min-h-[260px]">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider">
        <span className="font-semibold">БОКС // 2 МЕСТО · 1 РАЗРЯД</span>
        <span className="bg-[#141414] text-white px-2 py-0.5">С 12 ЛЕТ</span>
      </div>

      <div className="my-4 flex items-center justify-between gap-4">
        <div>
          <div className="text-3xl font-bold tracking-tight tabular-nums">
            {hits} <span className="text-base font-normal">ударов</span>
          </div>
          <p className="text-xs opacity-85 mt-1 max-w-[190px]">
            Боевые искусства с детства. Нажимай, чтобы проверить темп!
          </p>
        </div>

        <button
          type="button"
          onClick={handleHit}
          style={{
            transform: pulse ? "scale(0.9)" : "scale(1)",
          }}
          className="w-20 h-20 rounded-full bg-[#141414] text-white font-mono text-[10px] font-bold uppercase tracking-wider shadow-lg hover:bg-black transition-transform duration-150 cursor-pointer flex flex-col items-center justify-center gap-0.5"
        >
          <span className="text-lg">🥊</span>
          <span>УДАР</span>
        </button>
      </div>

      <div className="w-full h-2 bg-black/15 overflow-hidden">
        <div
          style={{ width: `${Math.min(100, (hits % 11) * 10)}%` }}
          className="h-full bg-[#141414] transition-all duration-200"
        />
      </div>
    </div>
  );
}

function CodeGrowthTile() {
  return (
    <div className="flex flex-col justify-between bg-[#141414] text-white border border-black/15 p-5 sm:p-6 min-h-[260px]">
      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-neutral-400">
        <span>CODE & FREELANCE // TW1X</span>
        <span className="text-[#b8f28a]">200+ ЛЮДЕЙ</span>
      </div>

      <div className="my-3 font-mono text-[11px] leading-relaxed bg-black/45 border border-white/10 p-3.5 text-neutral-300">
        <div>
          <span className="text-[#cbbcf6]">const</span>{" "}
          <span className="text-[#c6f1f7]">tw1x</span> = {"{"}
        </div>
        <div className="pl-3">
          name: <span className="text-[#b8f28a]">&quot;Амир&quot;</span>, age:{" "}
          <span className="text-[#ffd1a6]">14</span>,
        </div>
        <div className="pl-3">
          focus: [<span className="text-[#b8f28a]">&quot;Код&quot;</span>,{" "}
          <span className="text-[#b8f28a]">&quot;Физика&quot;</span>,{" "}
          <span className="text-[#b8f28a]">&quot;Алгебра&quot;</span>],
        </div>
        <div className="pl-3">
          projectUsers: <span className="text-[#ff8fe5]">&quot;200+&quot;</span>,
        </div>
        <div>{"};"}</div>
      </div>

      {/* Animated SVG growth curve */}
      <div className="flex items-center justify-between gap-4 pt-1">
        <svg viewBox="0 0 180 40" className="w-40 h-9 overflow-visible" fill="none">
          <path
            d="M2 34 C 35 32, 55 24, 85 20 C 115 16, 140 8, 176 4"
            stroke="#b8f28a"
            strokeWidth="2"
          />
          <circle cx="176" cy="4" r="3.5" fill="#ff5c00" />
        </svg>
        <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
          SCALE: 200+ USERS
        </span>
      </div>
    </div>
  );
}

export function InteractiveLabSection() {
  return (
    <section id="lab" className="w-full bg-white border-b border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-black/10">
        <div className="p-6 md:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-between gap-5">
          <span className="inline-block w-fit bg-[#141414] text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1">
            {"// ИНТЕРАКТИВНАЯ ЛАБОРАТОРИЯ"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.08] text-[#141414]">
            Попробуй сам: физика,
            <br />
            шахматы, бокс и код.
          </h2>
        </div>

        <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-center">
          <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
            Вдохновлено лучшими интерактивными студиями: вместо скучных картинок я
            сделал живые виджеты прямо внутри страницы — симулятор частиц, мини-шахматы,
            реакцию боксёра и терминал проекта.
          </p>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="p-6 md:p-10 max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-3">
          <MiniShooterTile />
        </div>
        <div className="lg:col-span-2">
          <PhysicsGeometryCanvas />
        </div>
        <div>
          <InteractiveChessTile />
        </div>
        <div>
          <BoxingReactionTile />
        </div>
        <div className="lg:col-span-2">
          <CodeGrowthTile />
        </div>
      </div>
    </section>
  );
}
