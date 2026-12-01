"use client";

import { useEffect, useState } from "react";

export function LiveClockSection() {
  const [time, setTime] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
    formatted: string;
    tzLabel: string;
  } | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const offsetMinutes = -now.getTimezoneOffset();
      const offsetHours = Math.round(offsetMinutes / 60);
      const sign = offsetHours >= 0 ? "+" : "";
      setTime({
        hours: now.getHours(),
        minutes: now.getMinutes(),
        seconds: now.getSeconds(),
        formatted: now.toLocaleTimeString("ru-RU", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
        tzLabel: `(GMT${sign}${offsetHours})`,
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const secDeg = time ? time.seconds * 6 : 0;
  const minDeg = time ? time.minutes * 6 + time.seconds * 0.1 : 0;
  const hourDeg = time ? (time.hours % 12) * 30 + time.minutes * 0.5 : 0;

  return (
    <section className="w-full bg-white border-b border-black/10 px-6 md:px-10 py-24 md:py-32 flex flex-col justify-between min-h-[520px]">
      <div className="max-w-[1400px] w-full mx-auto flex-1 flex flex-col md:flex-row items-center justify-between gap-12">
        {/* Left live digital time */}
        <div className="font-mono text-xs tracking-wider text-[#141414]">
          {time ? time.formatted : "--:--"}
        </div>

        {/* Center Dark Analog Clock matching 0:26-0:27 */}
        <div className="relative w-52 h-52 sm:w-60 sm:h-60 rounded-full bg-[#141414] flex items-center justify-center shadow-xl">
          {/* Colorful dot markers */}
          <span className="absolute top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#cbbcf6]" />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#b8f28a]" />
          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#ff5c00]" />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[#c6f1f7]" />

          {/* Hour numbers */}
          <span className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[9px] text-neutral-400">
            12
          </span>
          <span className="absolute right-6 top-1/2 -translate-y-1/2 font-mono text-[9px] text-neutral-400">
            3
          </span>
          <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-mono text-[9px] text-neutral-400">
            6
          </span>
          <span className="absolute left-6 top-1/2 -translate-y-1/2 font-mono text-[9px] text-neutral-400">
            9
          </span>

          {/* Hour Hand */}
          <div
            style={{ transform: `rotate(${hourDeg}deg)` }}
            className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-0.5 h-12 sm:h-14 bg-white origin-bottom transition-transform duration-300"
          />
          {/* Minute Hand */}
          <div
            style={{ transform: `rotate(${minDeg}deg)` }}
            className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-[1.5px] h-16 sm:h-20 bg-neutral-300 origin-bottom transition-transform duration-300"
          />
          {/* Second Hand */}
          <div
            style={{ transform: `rotate(${secDeg}deg)` }}
            className="absolute bottom-1/2 left-1/2 -translate-x-1/2 w-px h-20 sm:h-24 bg-[#ff5c00] origin-bottom"
          />

          {/* White center badge */}
          <div className="relative z-10 w-16 h-16 rounded-full bg-white flex flex-col items-center justify-center text-center shadow-xs">
            <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-400">
              AGE 14
            </span>
            <span className="font-mono text-[10px] font-bold text-[#141414]">
              TW1X
            </span>
          </div>
        </div>

        {/* Right Timezone label */}
        <div className="font-mono text-xs tracking-wider text-[#141414]">
          {time ? time.tzLabel : "(GMT+5)"}
        </div>
      </div>

      {/* Bottom tagline */}
      <div className="text-center font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-12">
        <div>TW1X // АМИР</div>
        <div className="text-[#141414] mt-1">ВСЕГДА В РАБОТЕ. ВСЕГДА В ИГРЕ.</div>
      </div>
    </section>
  );
}
