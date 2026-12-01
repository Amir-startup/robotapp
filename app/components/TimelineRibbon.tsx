"use client";

import { useState } from "react";

interface Milestone {
  step: string;
  era: string;
  title: string;
  desc: string;
  badge: string;
  color: string;
}

const MILESTONES: Milestone[] = [
  {
    step: "01",
    era: "ДЕТСТВО",
    title: "Боевые искусства",
    desc: "С ранних лет ходил на боевые искусства — выработал характер, реакцию и спортивную дисциплину.",
    badge: "БАЗА",
    color: "#ffd1a6",
  },
  {
    step: "02",
    era: "12 ЛЕТ",
    title: "Бокс: 2 место на городе",
    desc: "Выступил на городских соревнованиях по боксу, занял 2 место и присвоил себе 1-й разряд.",
    badge: "1 РАЗРЯД",
    color: "#ff5c00",
  },
  {
    step: "03",
    era: "ШКОЛА",
    title: "Шахматы и олимпиады",
    desc: "1-й разряд по шахматам на городских и областных турнирах за школу. 1–2 места на олимпиадах по алгебре и математике.",
    badge: "1–2 МЕСТА",
    color: "#c6f1f7",
  },
  {
    step: "04",
    era: "ФРИЛАНС",
    title: "Проект на 200+ людей",
    desc: "Работал на фрилансе и создал собственный проект, которым пользовались более 200 человек.",
    badge: "200+ USERS",
    color: "#b8f28a",
  },
  {
    step: "05",
    era: "КИБЕРСПОРТ",
    title: "Стримы → ACL & CISCUP",
    desc: "Был начинающим стримером, ушёл из-за нехватки времени. Порекомендовали за скилл в Block Strike — взял призовые в лигах.",
    badge: "PRO LEAGUE",
    color: "#cbbcf6",
  },
  {
    step: "06",
    era: "СЕЙЧАС · 14 ЛЕТ",
    title: "Код, физика и лиги",
    desc: "Учусь, программирую, изучаю физику, алгебру, геометрию и информатику. Параллельно играю все возможные лиги и праки.",
    badge: "TW1X · ACTIVE",
    color: "#ff8fe5",
  },
];

export function TimelineRibbon() {
  const [selected, setSelected] = useState(5);

  return (
    <section id="timeline" className="w-full bg-[#fafaf8] border-b border-black/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-14 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10">
          <div>
            <span className="inline-block bg-[#141414] text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 mb-4">
              {"// ХРОНОЛОГИЯ ПУТИ"}
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414]">
              Путь Амира «Tw1x» к 14 годам
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 max-w-xs">
            НАЖМИ НА ЛЮБОЙ ЭТАП В ЛЕНТЕ, ЧТОБЫ РАСКРЫТЬ КАРТОЧКУ СОБЫТИЯ
          </p>
        </div>

        {/* Interactive horizontal progress track */}
        <div className="relative py-8">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[54px] left-6 right-6 h-px bg-black/15"
          />
          <div
            aria-hidden="true"
            style={{ width: `${(selected / (MILESTONES.length - 1)) * 92}%` }}
            className="hidden lg:block absolute top-[53px] left-6 h-[3px] bg-gradient-to-r from-[#ff5c00] via-[#cbbcf6] to-[#b8f28a] transition-all duration-500"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {MILESTONES.map((item, idx) => {
              const isSelected = selected === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setSelected(idx)}
                  onMouseEnter={() => setSelected(idx)}
                  className={`group relative text-left p-4 border transition-all duration-300 transition-paper cursor-pointer ${
                    isSelected
                      ? "bg-white border-[#141414] shadow-lg -translate-y-1.5"
                      : "bg-white/60 border-black/10 hover:bg-white hover:-translate-y-0.5"
                  }`}
                >
                  {/* Timeline node dot */}
                  <div className="flex items-center justify-between mb-4">
                    <span
                      style={{ backgroundColor: item.color }}
                      className={`w-3.5 h-3.5 rounded-full border border-black/30 transition-transform duration-300 ${
                        isSelected ? "scale-125" : "scale-100"
                      }`}
                    />
                    <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400">
                      {item.era}
                    </span>
                  </div>

                  <div className="font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                    ЭТАП {item.step}
                  </div>
                  <h3 className="text-sm font-semibold tracking-tight text-[#141414] mt-1">
                    {item.title}
                  </h3>

                  <div
                    style={{
                      backgroundColor: isSelected ? item.color : "transparent",
                    }}
                    className="mt-3 inline-block font-mono text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 border border-black/15"
                  >
                    {item.badge}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Expanded detail bar for active milestone */}
        <div
          key={selected}
          className="mt-2 bg-white border border-black/15 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 paper-sheet-shadow animate-sheet-unfold"
        >
          <div className="flex items-start gap-4">
            <span
              style={{ backgroundColor: MILESTONES[selected].color }}
              className="shrink-0 w-11 h-11 flex items-center justify-center font-mono text-xs font-bold border border-black/20"
            >
              {MILESTONES[selected].step}
            </span>
            <div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                {MILESTONES[selected].era} · {MILESTONES[selected].badge}
              </div>
              <h4 className="text-xl font-semibold tracking-tight text-[#141414] mt-0.5">
                {MILESTONES[selected].title}
              </h4>
              <p className="text-sm text-neutral-600 mt-1.5 max-w-2xl leading-relaxed">
                {MILESTONES[selected].desc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setSelected((selected - 1 + MILESTONES.length) % MILESTONES.length)
              }
              className="font-mono text-[10px] uppercase px-3 py-2 border border-black/15 hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
            >
              ← НАЗАД
            </button>
            <button
              type="button"
              onClick={() => setSelected((selected + 1) % MILESTONES.length)}
              className="font-mono text-[10px] uppercase px-3 py-2 bg-[#141414] text-white hover:bg-[#ff5c00] transition-colors cursor-pointer"
            >
              ДАЛЕЕ →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
