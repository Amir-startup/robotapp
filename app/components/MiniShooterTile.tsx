"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface FloatingDamage {
  id: number;
  x: number;
  y: number;
  vy: number;
  life: number;
  text: string;
  color: string;
}

interface BlockDebris {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
}

interface Tracer {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  life: number;
}

const MAX_HP = 100;
const SHOT_DAMAGE = 20;

export function MiniShooterTile() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [hud, setHud] = useState({
    hp: MAX_HP,
    hitsOnCurrent: 0,
    kills: 0,
    shots: 0,
    totalHits: 0,
    lastFeed: "НАВЕДИСЬ ПРИЦЕЛОМ И СТРЕЛЯЙ (-20 HP ЗА ВЫСТРЕЛ)",
  });

  const gameRef = useRef({
    mouseX: 320,
    mouseY: 180,
    mouseIn: false,
    enemyX: 320,
    enemyY: 165,
    enemyVx: 2.1,
    enemyHp: MAX_HP,
    enemyAlive: true,
    respawnTimer: 0,
    hitFlash: 0,
    recoil: 0,
    muzzleFlash: 0,
    hitmarkerLife: 0,
    kills: 0,
    shots: 0,
    totalHits: 0,
    hitsOnCurrent: 0,
    nextId: 1,
    damages: [] as FloatingDamage[],
    debris: [] as BlockDebris[],
    tracers: [] as Tracer[],
  });

  const resetGame = useCallback(() => {
    const g = gameRef.current;
    g.enemyHp = MAX_HP;
    g.enemyAlive = true;
    g.respawnTimer = 0;
    g.hitsOnCurrent = 0;
    g.kills = 0;
    g.shots = 0;
    g.totalHits = 0;
    g.damages = [];
    g.debris = [];
    g.tracers = [];
    setHud({
      hp: MAX_HP,
      hitsOnCurrent: 0,
      kills: 0,
      shots: 0,
      totalHits: 0,
      lastFeed: "АРЕНA ПЕРЕЗАПУЩЕНА · 5 ПОПАДАНИЙ = ФРАГ",
    });
  }, []);

  const handleShoot = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const w = rect.width;
    const h = rect.height;

    const g = gameRef.current;
    g.mouseX = x;
    g.mouseY = y;
    g.recoil = 1;
    g.muzzleFlash = 1;
    g.shots += 1;

    // Bullet tracer from shotgun barrel tip (bottom-right) to crosshair
    const gunTipX = w * 0.72 + (x - w * 0.5) * 0.14;
    const gunTipY = h - 58 + (y - h * 0.5) * 0.08;
    g.tracers.push({
      x1: gunTipX,
      y1: gunTipY,
      x2: x,
      y2: y,
      life: 1,
    });

    let feedText = "ПРОМАХ · СКОРРЕКТИРУЙ ПРИЦЕЛ";

    if (g.enemyAlive) {
      // Enemy blocky hitbox (centered around enemyX, enemyY)
      const ex = g.enemyX;
      const ey = g.enemyY;
      const hitBody =
        x >= ex - 24 && x <= ex + 24 && y >= ey - 54 && y <= ey + 34;

      if (hitBody) {
        g.totalHits += 1;
        g.hitsOnCurrent += 1;
        g.enemyHp = Math.max(0, g.enemyHp - SHOT_DAMAGE);
        g.hitFlash = 1;
        g.hitmarkerLife = 1;
        g.nextId += 1;

        g.damages.push({
          id: g.nextId,
          x: x + ((g.nextId % 3) - 1) * 8,
          y: y - 10,
          vy: -1.35,
          life: 1,
          text: `-${SHOT_DAMAGE}`,
          color: g.enemyHp === 0 ? "#ff5c00" : "#b8f28a",
        });

        if (g.enemyHp <= 0) {
          g.enemyAlive = false;
          g.respawnTimer = 65; // ~1.1s at 60fps
          g.kills += 1;
          feedText = `TW1X [РУЖЬЁ] ⌖ ПРОТИВНИК УНИЧТОЖЕН (5/5 · -100 HP)`;

          // Blocky elimination debris burst
          const debrisColors = ["#ff5c00", "#141414", "#cbbcf6", "#c6f1f7"];
          for (let i = 0; i < 16; i++) {
            const angle = (Math.PI * 2 * i) / 16;
            const speed = 1.6 + (i % 4) * 0.9;
            g.debris.push({
              x: ex,
              y: ey - 10,
              vx: Math.cos(angle) * speed,
              vy: Math.sin(angle) * speed - 1.5,
              size: 5 + (i % 4) * 2,
              color: debrisColors[i % debrisColors.length],
              life: 1,
            });
          }
        } else {
          feedText = `ПОПАДАНИЕ! -20 HP (ОСТАЛОСЬ ${g.enemyHp} HP · ${g.hitsOnCurrent}/5)`;
        }
      }
    }

    setHud({
      hp: g.enemyHp,
      hitsOnCurrent: g.hitsOnCurrent,
      kills: g.kills,
      shots: g.shots,
      totalHits: g.totalHits,
      lastFeed: feedText,
    });
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = gameRef.current;
      if (g.enemyX > rect.width - 50) g.enemyX = rect.width * 0.5;
      g.enemyY = rect.height * 0.52;
    };

    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 1;
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const g = gameRef.current;

      // Update enemy movement & respawn
      if (g.enemyAlive) {
        const speedBoost = 1 + Math.min(g.kills * 0.14, 1.2);
        g.enemyX += g.enemyVx * speedBoost;
        g.enemyY = h * 0.54 + Math.sin(tick * 0.06) * 7;

        const minX = 64;
        const maxX = Math.max(w - 64, 120);
        if (g.enemyX <= minX) {
          g.enemyX = minX;
          g.enemyVx = Math.abs(g.enemyVx);
        } else if (g.enemyX >= maxX) {
          g.enemyX = maxX;
          g.enemyVx = -Math.abs(g.enemyVx);
        }
      } else {
        g.respawnTimer -= 1;
        if (g.respawnTimer <= 0) {
          g.enemyAlive = true;
          g.enemyHp = MAX_HP;
          g.hitsOnCurrent = 0;
          g.enemyX = tick % 2 === 0 ? 90 : Math.max(w - 90, 120);
          setHud((prev) => ({
            ...prev,
            hp: MAX_HP,
            hitsOnCurrent: 0,
            lastFeed: "НОВЫЙ ВРАГ НА ПОЗИЦИИ (100 HP)",
          }));
        }
      }

      // Decay weapon & hit effects
      g.recoil = Math.max(0, g.recoil - 0.12);
      g.muzzleFlash = Math.max(0, g.muzzleFlash - 0.25);
      g.hitFlash = Math.max(0, g.hitFlash - 0.14);
      g.hitmarkerLife = Math.max(0, g.hitmarkerLife - 0.1);

      // Update floating damage numbers
      g.damages = g.damages
        .map((d) => ({ ...d, y: d.y + d.vy, life: d.life - 0.025 }))
        .filter((d) => d.life > 0);

      // Update tracers
      g.tracers = g.tracers
        .map((t) => ({ ...t, life: t.life - 0.16 }))
        .filter((t) => t.life > 0);

      // Update debris
      g.debris = g.debris
        .map((b) => ({
          ...b,
          x: b.x + b.vx,
          y: b.y + b.vy,
          vy: b.vy + 0.12,
          life: b.life - 0.025,
        }))
        .filter((b) => b.life > 0);

      // --- DRAW ARENA BACKGROUND (Block Strike / Dust Cyber Map) ---
      const skyGrad = ctx.createLinearGradient(0, 0, 0, h * 0.68);
      skyGrad.addColorStop(0, "#101219");
      skyGrad.addColorStop(1, "#1e2230");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Perspective floor
      const floorY = h * 0.66;
      const floorGrad = ctx.createLinearGradient(0, floorY, 0, h);
      floorGrad.addColorStop(0, "#242632");
      floorGrad.addColorStop(1, "#121318");
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, floorY, w, h - floorY);

      // Horizon & perspective grid lines
      ctx.strokeStyle = "rgba(198, 241, 247, 0.12)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, floorY);
      ctx.lineTo(w, floorY);
      ctx.stroke();

      for (let i = -5; i <= 5; i++) {
        const topX = w * 0.5 + i * (w * 0.08);
        const botX = w * 0.5 + i * (w * 0.22);
        ctx.beginPath();
        ctx.moveTo(topX, floorY);
        ctx.lineTo(botX, h);
        ctx.stroke();
      }

      // Left & right tactical crates (cover blocks)
      const drawCrate = (cx: number, cy: number, cw: number, ch: number) => {
        ctx.fillStyle = "#2b2c36";
        ctx.fillRect(cx, cy, cw, ch);
        ctx.strokeStyle = "rgba(255,255,255,0.14)";
        ctx.strokeRect(cx, cy, cw, ch);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + cw, cy + ch);
        ctx.stroke();
      };
      drawCrate(24, floorY - 38, 42, 42);
      drawCrate(w - 70, floorY - 46, 46, 50);

      // --- DRAW ENEMY (Block Strike / Roblox Tactical Target) ---
      if (g.enemyAlive) {
        const ex = g.enemyX;
        const ey = g.enemyY;
        const flash = g.hitFlash > 0.25;

        // Shadow on floor
        ctx.fillStyle = "rgba(0,0,0,0.45)";
        ctx.beginPath();
        ctx.ellipse(ex, ey + 38, 22, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Legs
        ctx.fillStyle = flash ? "#ffffff" : "#1c1d24";
        ctx.fillRect(ex - 13, ey + 12, 10, 24);
        ctx.fillRect(ex + 3, ey + 12, 10, 24);

        // Torso (vest)
        ctx.fillStyle = flash ? "#ff5c00" : "#2f3344";
        ctx.fillRect(ex - 16, ey - 24, 32, 36);
        ctx.strokeStyle = flash ? "#ffffff" : "#cbbcf6";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(ex - 16, ey - 24, 32, 36);

        // Chest target emblem
        ctx.fillStyle = flash ? "#ffffff" : "#ff5c00";
        ctx.fillRect(ex - 5, ey - 12, 10, 10);

        // Arms
        ctx.fillStyle = flash ? "#ffffff" : "#3a3f52";
        ctx.fillRect(ex - 24, ey - 22, 8, 26);
        ctx.fillRect(ex + 16, ey - 22, 8, 26);

        // Blocky Head + Tactical Visor
        ctx.fillStyle = flash ? "#ffffff" : "#e5d7c3";
        ctx.fillRect(ex - 12, ey - 50, 24, 23);
        ctx.fillStyle = "#141414";
        ctx.fillRect(ex - 12, ey - 52, 24, 7); // helmet top
        ctx.fillStyle = flash ? "#ff2e2e" : "#ff5c00";
        ctx.fillRect(ex - 9, ey - 41, 18, 5); // glowing visor

        // Floating HP Bar above enemy head
        const barW = 54;
        const barH = 6;
        const barX = ex - barW / 2;
        const barY = ey - 68;
        ctx.fillStyle = "rgba(0,0,0,0.75)";
        ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
        ctx.fillStyle =
          g.enemyHp > 40 ? "#b8f28a" : g.enemyHp > 20 ? "#ffd1a6" : "#ff3838";
        ctx.fillRect(barX, barY, (barW * g.enemyHp) / MAX_HP, barH);

        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 10px monospace";
        ctx.textAlign = "center";
        ctx.fillText(`${g.enemyHp} HP`, ex, barY - 5);
      } else {
        // Respawn countdown indicator
        ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
        ctx.font = "11px monospace";
        ctx.textAlign = "center";
        ctx.fillText("ВРАГ УСТРАНЁН · СПАВН СЛЕДУЮЩЕГО...", w * 0.5, h * 0.48);
      }

      // --- DRAW DEBRIS & TRACERS ---
      g.debris.forEach((b) => {
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.fillStyle = b.color;
        ctx.fillRect(b.x, b.y, b.size, b.size);
      });
      ctx.globalAlpha = 1;

      g.tracers.forEach((t) => {
        ctx.strokeStyle = `rgba(255, 224, 130, ${t.life})`;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(t.x1, t.y1);
        ctx.lineTo(t.x2, t.y2);
        ctx.stroke();
      });

      // --- DRAW FLOATING -20 DAMAGE NUMBERS ---
      g.damages.forEach((d) => {
        ctx.globalAlpha = Math.max(0, d.life);
        ctx.fillStyle = d.color;
        ctx.font = "bold 16px monospace";
        ctx.textAlign = "center";
        ctx.fillText(d.text, d.x, d.y);
      });
      ctx.globalAlpha = 1;

      // --- DRAW FIRST-PERSON SHOTGUN ("РУЖЬЁ") IN HAND ---
      const swayX = (g.mouseX - w * 0.5) * 0.14;
      const swayY = (g.mouseY - h * 0.5) * 0.08;
      const recoilKickX = g.recoil * 16;
      const recoilKickY = g.recoil * 18;
      const recoilRot = -g.recoil * 0.14;

      ctx.save();
      ctx.translate(w * 0.74 + swayX + recoilKickX, h + 10 + swayY + recoilKickY);
      ctx.rotate(recoilRot);

      // Muzzle flash on shot
      if (g.muzzleFlash > 0.05) {
        ctx.save();
        ctx.translate(-34, -84);
        ctx.fillStyle = `rgba(255, 196, 60, ${g.muzzleFlash})`;
        ctx.beginPath();
        ctx.arc(0, 0, 22 * g.muzzleFlash, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 255, 255, ${g.muzzleFlash})`;
        ctx.beginPath();
        ctx.arc(0, 0, 10 * g.muzzleFlash, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // First-person gloved hand holding shotgun
      ctx.fillStyle = "#20222a";
      ctx.beginPath();
      ctx.roundRect(-22, -46, 36, 48, 8);
      ctx.fill();

      // Wooden stock / grip
      ctx.fillStyle = "#8a4b24";
      ctx.beginPath();
      ctx.moveTo(-12, -42);
      ctx.lineTo(38, 12);
      ctx.lineTo(14, 24);
      ctx.lineTo(-24, -26);
      ctx.closePath();
      ctx.fill();

      // Receiver body
      ctx.fillStyle = "#2b2d35";
      ctx.beginPath();
      ctx.moveTo(-36, -74);
      ctx.lineTo(14, -20);
      ctx.lineTo(-2, -10);
      ctx.lineTo(-48, -62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Long barrel + underbarrel tube
      ctx.fillStyle = "#18191f";
      ctx.beginPath();
      ctx.moveTo(-40, -88);
      ctx.lineTo(-28, -74);
      ctx.lineTo(-14, -56);
      ctx.lineTo(-26, -48);
      ctx.lineTo(-56, -82);
      ctx.closePath();
      ctx.fill();

      // Pump-action wooden forend
      ctx.fillStyle = "#a35a2b";
      ctx.beginPath();
      ctx.moveTo(-38, -70);
      ctx.lineTo(-24, -54);
      ctx.lineTo(-32, -46);
      ctx.lineTo(-46, -62);
      ctx.closePath();
      ctx.fill();

      // Glowing front iron sight
      ctx.fillStyle = "#b8f28a";
      ctx.fillRect(-43, -89, 4, 4);

      ctx.restore();

      // --- DRAW TACTICAL CROSSHAIR + HITMARKER ---
      const cx = g.mouseIn ? g.mouseX : w * 0.5;
      const cy = g.mouseIn ? g.mouseY : h * 0.45;
      const spread = 6 + g.recoil * 10;

      ctx.strokeStyle = "#b8f28a";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(cx - spread - 7, cy);
      ctx.lineTo(cx - spread, cy);
      ctx.moveTo(cx + spread, cy);
      ctx.lineTo(cx + spread + 7, cy);
      ctx.moveTo(cx, cy - spread - 7);
      ctx.lineTo(cx, cy - spread);
      ctx.moveTo(cx, cy + spread);
      ctx.lineTo(cx, cy + spread + 7);
      ctx.stroke();

      ctx.fillStyle = "#ff5c00";
      ctx.beginPath();
      ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // X hitmarker when hitting enemy
      if (g.hitmarkerLife > 0.05) {
        ctx.strokeStyle = `rgba(255, 92, 0, ${g.hitmarkerLife})`;
        ctx.lineWidth = 2.2;
        const hm = 10;
        ctx.beginPath();
        ctx.moveTo(cx - hm, cy - hm);
        ctx.lineTo(cx - 4, cy - 4);
        ctx.moveTo(cx + hm, cy - hm);
        ctx.lineTo(cx + 4, cy - 4);
        ctx.moveTo(cx - hm, cy + hm);
        ctx.lineTo(cx - 4, cy + 4);
        ctx.moveTo(cx + hm, cy + hm);
        ctx.lineTo(cx + 4, cy + 4);
        ctx.stroke();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const accuracy =
    hud.shots > 0 ? Math.round((hud.totalHits / hud.shots) * 100) : 0;

  return (
    <div className="relative flex flex-col justify-between bg-[#0e0f13] text-white border border-black/20 p-5 sm:p-6 overflow-hidden">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div>
          <span className="font-mono text-[9px] uppercase tracking-wider text-[#ff5c00]">
            BLOCK STRIKE // МИНИ-ШУТЕР (РУЖЬЁ)
          </span>
          <h3 className="text-lg sm:text-xl font-semibold tracking-tight mt-0.5">
            Наведи прицел и сбей противника за 5 выстрелов
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase">
          <div className="border border-white/15 bg-white/5 px-2.5 py-1">
            HP ВРАГА:{" "}
            <span className="text-[#b8f28a] font-bold">{hud.hp}/100</span>
          </div>
          <div className="border border-white/15 bg-white/5 px-2.5 py-1">
            ПОПАДАНИЯ:{" "}
            <span className="text-[#cbbcf6] font-bold">
              {hud.hitsOnCurrent}/5
            </span>
          </div>
          <div className="border border-white/15 bg-white/5 px-2.5 py-1">
            ФРАГИ: <span className="text-[#ff5c00] font-bold">{hud.kills}</span>
          </div>
          <div className="border border-white/15 bg-white/5 px-2.5 py-1 hidden sm:block">
            ТОЧНОСТЬ: <span className="text-[#c6f1f7]">{accuracy}%</span>
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="border border-white/20 bg-white/10 hover:bg-[#ff5c00] hover:text-[#141414] px-2.5 py-1 cursor-pointer transition-colors"
          >
            СБРОС
          </button>
        </div>
      </div>

      {/* Interactive First-Person Shooter Canvas */}
      <canvas
        ref={canvasRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          gameRef.current.mouseX = e.clientX - rect.left;
          gameRef.current.mouseY = e.clientY - rect.top;
          gameRef.current.mouseIn = true;
        }}
        onPointerLeave={() => {
          gameRef.current.mouseIn = false;
        }}
        onPointerDown={(e) => handleShoot(e.clientX, e.clientY)}
        className="w-full h-72 sm:h-80 my-4 rounded border border-white/15 cursor-none select-none touch-manipulation"
      />

      {/* Bottom Kill Feed & Controls Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider">
        <span className="text-[#b8f28a]">{hud.lastFeed}</span>
        <span className="text-neutral-400">
          КЛИК = ВЫСТРЕЛ (-20 HP) · 5×20 = 100 HP
        </span>
      </div>
    </div>
  );
}
