"use client";

import { useState } from "react";

interface HighlightCard {
  id: string;
  fileNo: string;
  bg: string;
  tabBg: string;
  statement: string;
  tag: string;
  metric: string;
  detail: string;
  stampText: string;
  icon: string;
}

const HIGHLIGHTS: HighlightCard[] = [
  {
    id: "boxing",
    fileNo: "01",
    bg: "#b8f28a",
    tabBg: "#9fe06e",
    statement:
      "В детстве пошёл в боевые искусства — в 12 лет занял 2 место на городе по боксу.",
    tag: "БОКС · 1 РАЗРЯД",
    metric: "🥈 2 МЕСТО",
    detail: "ГОРОДСКОЙ ТУРНИР · 1 РАЗРЯД",
    stampText: "1 РАЗРЯД",
    icon: "🥊",
  },
  {
    id: "chess",
    fileNo: "02",
    bg: "#ff8fe5",
    tabBg: "#ed72d0",
    statement:
      "Играю в шахматы на 1-й разряд: представлял школу на городских и областных турнирах.",
    tag: "ШАХМАТЫ · 1 РАЗРЯД",
    metric: "♞ 1 РАЗРЯД",
    detail: "ГОРОД И ОБЛАСТЬ ЗА ШКОЛУ",
    stampText: "ОБЛАСТЬ",
    icon: "♟",
  },
  {
    id: "olympiads",
    fileNo: "03",
    bg: "#c6f1f7",
    tabBg: "#a6e1ea",
    statement:
      "Занимал 1–2 места на олимпиадах по алгебре и математике. Люблю физику и геометрию.",
    tag: "ОЛИМПИАДЫ · НАУКА",
    metric: "🏆 1–2 МЕСТА",
    detail: "АЛГЕБРА · МАТЕМАТИКА · ФИЗИКА",
    stampText: "ПРИЗЁР",
    icon: "∑",
  },
  {
    id: "freelance",
    fileNo: "04",
    bg: "#cbbcf6",
    tabBg: "#b4a0ec",
    statement:
      "Бывший фрилансер: разработал и запустил проект, который собрал более 200 людей.",
    tag: "ФРИЛАНС · ПРОЕКТ",
    metric: "200+ ЛЮДЕЙ",
    detail: "СОБСТВЕННЫЙ ПРОЕКТ · DEV",
    stampText: "200+ USERS",
    icon: "</>",
  },
  {
    id: "leagues",
    fileNo: "05",
    bg: "#ffd1a6",
    tabBg: "#f2ba84",
    statement:
      "Известный игрок в ACL и CISCUP по Block Strike: призовые места с командой и праки.",
    tag: "ACL · CISCUP",
    metric: "ALL LEAGUES",
    detail: "BLOCK STRIKE · CS2 IN ROBLOX",
    stampText: "PRO LEAGUE",
    icon: "⌖",
  },
];

export function HighlightCards() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="highlights" className="w-full bg-white border-b border-black/10">
      {/* Header row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-black/10">
        <div className="p-6 md:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-between gap-6">
          <span className="inline-block w-fit bg-[#141414] text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1">
            {"// ДОСТИЖЕНИЯ И РАЗРЯДЫ"}
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1] text-[#141414]">
            Дисциплина спорта.
            <br />
            Точность математики.
          </h2>
        </div>

        <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-center gap-4">
          <p className="text-lg sm:text-xl font-medium leading-snug text-[#141414]">
            Бокс дал стойкость, шахматы — просчёт на несколько ходов вперёд, а физика и
            алгебра — системное мышление для кода и командной игры.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 leading-relaxed">
            Каждая карточка ниже — как отдельная папка в архиве: наведи или нажми, чтобы
            выдвинуть вложенный бланк.
          </p>
        </div>
      </div>

      {/* Horizontal physical colored archive folders strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 bg-[#f4f3ef] pt-8 px-4 md:px-6 pb-8 gap-4">
        {HIGHLIGHTS.map((card) => {
          const isOpen = hoveredId === card.id;

          return (
            <div
              key={card.id}
              onMouseEnter={() => setHoveredId(card.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => setHoveredId(isOpen ? null : card.id)}
              className="relative flex flex-col cursor-pointer select-none pt-5"
              style={{ perspective: "1000px" }}
            >
              {/* Die-cut top folder tab */}
              <div
                style={{ backgroundColor: card.tabBg }}
                className="relative h-5 w-28 rounded-t-md border-x border-t border-black/20 px-2.5 flex items-center justify-between paper-grain"
              >
                <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-[#141414]">
                  ДЕЛО №{card.fileNo}
                </span>
              </div>

              {/* Back folder board + sliding paper sheet */}
              <div
                style={{ backgroundColor: card.tabBg }}
                className="relative border border-black/20 pt-3 px-2.5 pb-2 paper-grain"
              >
                {/* Sliding achievement paper sheet */}
                <div
                  style={{
                    transform: isOpen
                      ? "translateY(-26px) rotate(-1.5deg)"
                      : "translateY(-4px) rotate(0deg)",
                  }}
                  className="relative z-10 bg-[#fcfaf5] border border-black/15 p-3.5 paper-sheet-shadow transition-all duration-500 transition-paper"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-mono text-xs font-bold text-[#141414]">
                      {card.metric}
                    </span>
                    <span className="text-lg font-mono text-[#141414]">
                      {card.icon}
                    </span>
                  </div>
                  <div className="h-px w-full bg-black/10 my-1.5" />
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[8px] uppercase tracking-wider text-neutral-600">
                      {card.detail}
                    </span>
                    <span className="font-mono text-[8px] font-bold px-1.5 py-0.5 border border-dashed border-red-600/70 text-red-700 -rotate-3 shrink-0">
                      {card.stampText}
                    </span>
                  </div>
                </div>

                {/* Front hinged folder cover */}
                <div
                  style={{
                    backgroundColor: card.bg,
                    transformOrigin: "bottom center",
                    transform: isOpen ? "rotateX(-16deg)" : "rotateX(0deg)",
                  }}
                  className="relative z-20 -mt-4 p-4 min-h-[205px] border-t border-black/20 flex flex-col justify-between folder-pocket-shadow paper-grain transition-transform duration-500 transition-paper"
                >
                  {/* Metal brad / folder eyelet */}
                  <div className="flex items-center justify-between">
                    <div className="w-2.5 h-2.5 rounded-full bg-neutral-300 border border-black/30 shadow-inner" />
                    <span className="font-mono text-[8px] uppercase tracking-wider text-black/50">
                      {isOpen ? "ОТКРЫТО" : "АРХИВ"}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] font-medium leading-snug text-[#141414] my-3">
                    {card.statement}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-black/10">
                    <span className="font-mono text-[9px] uppercase tracking-wider font-semibold text-[#141414]">
                      {card.tag}
                    </span>
                    <span className="inline-flex w-5 h-5 items-center justify-center bg-[#141414] text-white font-mono text-[10px]">
                      ↗
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
