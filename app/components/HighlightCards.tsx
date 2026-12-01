"use client";

interface HighlightCard {
  id: string;
  bg: string;
  statement: string;
  tag: string;
  metric: string;
  detail: string;
  icon: string;
}

const HIGHLIGHTS: HighlightCard[] = [
  {
    id: "boxing",
    bg: "bg-[#b8f28a]",
    statement:
      "В детстве пошёл в боевые искусства — в 12 лет занял 2 место на городе по боксу.",
    tag: "БОКС · 1 РАЗРЯД",
    metric: "🥈 2 МЕСТО",
    detail: "ГОРОДСКОЙ ТУРНИР · 1 РАЗРЯД",
    icon: "🥊",
  },
  {
    id: "chess",
    bg: "bg-[#ff8fe5]",
    statement:
      "Играю в шахматы на 1-й разряд: представлял школу на городских и областных турнирах.",
    tag: "ШАХМАТЫ · 1 РАЗРЯД",
    metric: "♞ 1 РАЗРЯД",
    detail: "ГОРОД И ОБЛАСТЬ ЗА ШКОЛУ",
    icon: "♟",
  },
  {
    id: "olympiads",
    bg: "bg-[#c6f1f7]",
    statement:
      "Занимал 1–2 места на олимпиадах по алгебре и математике. Люблю физику и геометрию.",
    tag: "ОЛИМПИАДЫ · НАУКА",
    metric: "🏆 1–2 МЕСТА",
    detail: "АЛГЕБРА · МАТЕМАТИКА · ФИЗИКА",
    icon: "∑",
  },
  {
    id: "freelance",
    bg: "bg-[#cbbcf6]",
    statement:
      "Бывший фрилансер: разработал и запустил проект, который собрал более 200 людей.",
    tag: "ФРИЛАНС · ПРОЕКТ",
    metric: "200+ ЛЮДЕЙ",
    detail: "СОБСТВЕННЫЙ ПРОЕКТ · DEV",
    icon: "</>",
  },
  {
    id: "leagues",
    bg: "bg-[#ffd1a6]",
    statement:
      "Известный игрок в ACL и CISCUP по Block Strike: призовые места с командой и праки.",
    tag: "ACL · CISCUP",
    metric: "ALL LEAGUES",
    detail: "BLOCK STRIKE · CS2 IN ROBLOX",
    icon: "⌖",
  },
];

export function HighlightCards() {
  return (
    <section id="highlights" className="w-full bg-white border-b border-black/10">
      {/* Header row matching 0:11 in video */}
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
            В 14 лет я продолжаю развиваться одновременно в учёбе, программировании и
            соревновательных лигах.
          </p>
        </div>
      </div>

      {/* Horizontal colorful cards strip matching 0:12-0:14 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">
        {HIGHLIGHTS.map((card, idx) => (
          <div
            key={card.id}
            className={`${card.bg} p-6 flex flex-col justify-between min-h-[340px] border-b lg:border-b-0 border-black/10 ${
              idx < HIGHLIGHTS.length - 1 ? "lg:border-r" : ""
            } hover:-translate-y-1.5 transition-transform duration-300`}
          >
            <p className="text-base sm:text-lg font-medium leading-snug text-[#141414]">
              {card.statement}
            </p>

            {/* Center visual badge block */}
            <div className="my-6 bg-white/75 backdrop-blur-xs border border-black/15 p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-[#141414]">
                  {card.metric}
                </span>
                <span className="text-xl font-mono text-[#141414]">{card.icon}</span>
              </div>
              <div className="h-px w-full bg-black/10" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-700">
                {card.detail}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider font-semibold text-[#141414]">
                {card.tag}
              </span>
              <span className="inline-flex w-5 h-5 items-center justify-center bg-[#141414] text-white font-mono text-[10px]">
                ↗
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
