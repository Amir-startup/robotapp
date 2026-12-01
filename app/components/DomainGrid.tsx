"use client";

interface DomainItem {
  num: string;
  title: string;
  caption: string;
  tags: string[];
  artwork: React.ReactNode;
}

const DOMAINS: DomainItem[] = [
  {
    num: "01",
    title: "Программирование и фриланс",
    caption:
      "В прошлом занимался фрилансом и создал собственный проект, где собралось более 200 человек. Сейчас активно качаю разработку и информатику.",
    tags: ["CODE", "200+ USERS", "FREELANCE"],
    artwork: (
      <div className="relative w-full h-36 bg-[#1d2cff] overflow-hidden flex items-center justify-center border border-black/10 group-hover:scale-[1.03] transition-transform duration-300">
        <div
          className="absolute inset-0 opacity-65"
          style={{
            backgroundImage:
              "radial-gradient(#ffffff 1.5px, transparent 1.5px), radial-gradient(#090f7a 1.5px, #1d2cff 1.5px)",
            backgroundSize: "14px 14px",
            backgroundPosition: "0 0, 7px 7px",
          }}
        />
        <div className="relative z-10 bg-black/85 text-[#b8f28a] font-mono text-[11px] px-3 py-2 border border-white/20 shadow-md">
          <div>&gt; project.users = 200+</div>
          <div className="text-white/70 text-[10px] mt-0.5">status: active_dev</div>
        </div>
      </div>
    ),
  },
  {
    num: "02",
    title: "Олимпиады и точные науки",
    caption:
      "Занимал 1–2 места на олимпиадах по алгебре и математике. Обожаю физику, алгебру, геометрию и информатику — всё, где работает логика.",
    tags: ["АЛГЕБРА", "ФИЗИКА", "ГЕОМЕТРИЯ"],
    artwork: (
      <div className="relative w-full h-36 bg-[#f5edd2] overflow-hidden flex items-center justify-center border border-black/10 group-hover:scale-[1.03] transition-transform duration-300">
        <svg viewBox="0 0 180 120" className="w-40 h-28" fill="none">
          <polygon
            points="90,14 150,96 30,96"
            fill="#e5c84d"
            stroke="#141414"
            strokeWidth="1.5"
          />
          <circle cx="90" cy="68" r="24" stroke="#141414" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M30 96 L150 38" stroke="#ff5c00" strokeWidth="1.5" />
          <text
            x="90"
            y="72"
            textAnchor="middle"
            className="fill-[#141414] font-mono text-[10px] font-bold"
          >
            1–2 МЕСТА
          </text>
        </svg>
      </div>
    ),
  },
  {
    num: "03",
    title: "Бокс и шахматы (1 разряд)",
    caption:
      "С детства в боевых искусствах: в 12 лет занял 2 место на городе по боксу и получил 1 разряд. В шахматах тоже 1 разряд — играл за школу на городе и области.",
    tags: ["БОКС 1Р", "ШАХМАТЫ 1Р", "ТУРНИРЫ"],
    artwork: (
      <div className="relative w-full h-36 bg-[#e5e5e3] overflow-hidden flex items-center justify-between px-4 border border-black/10 group-hover:scale-[1.03] transition-transform duration-300">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] bg-[#141414] text-white px-2 py-0.5 w-fit">
            BOXING // 12 Y.O.
          </span>
          <span className="text-lg font-bold tracking-tight text-[#141414]">
            2 место · 1 разряд
          </span>
          <span className="font-mono text-[10px] text-neutral-600">
            + Шахматы: 1 разряд (область)
          </span>
        </div>
        <div className="text-4xl select-none opacity-80">♞</div>
      </div>
    ),
  },
  {
    num: "04",
    title: "Киберспорт: ACL & CISCUP",
    caption:
      "Сильный игрок в Block Strike (аналог CS2 в Roblox). Призовые места с командой, тренировочные турниры и участие во всех возможных лигах.",
    tags: ["BLOCK STRIKE", "ACL", "CISCUP"],
    artwork: (
      <div className="relative w-full h-36 bg-[#0e1726] overflow-hidden flex items-center justify-center border border-black/10 group-hover:scale-[1.03] transition-transform duration-300">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, #5ce1e6 1px, transparent 1px), linear-gradient(to bottom, #5ce1e6 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative z-10 text-center">
          <div className="inline-flex items-center gap-1.5 bg-[#ff5c00] text-[#141414] font-mono text-[10px] font-bold px-2.5 py-0.5">
            <span>PRIZE PLACES</span>
          </div>
          <div className="text-white font-semibold tracking-tight text-base mt-1.5">
            ACL · CISCUP
          </div>
          <div className="font-mono text-[10px] text-[#c6f1f7]">
            BLOCK STRIKE // CS2 IN ROBLOX
          </div>
        </div>
      </div>
    ),
  },
];

export function DomainGrid() {
  return (
    <section id="about" className="w-full bg-white border-b border-black/10">
      {/* Top split editorial header */}
      <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-black/10">
        <div className="p-6 md:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-between gap-8">
          <span className="inline-block w-fit bg-[#141414] text-white font-mono text-[10px] uppercase tracking-wider px-2.5 py-1">
            {"// ОБО МНЕ"}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.08] text-[#141414] max-w-md">
            Амир «Tw1x».
            <br />
            Код, наука и характер.
          </h2>
        </div>

        <div className="p-6 md:p-10 lg:p-12 flex flex-col justify-center gap-5 text-base sm:text-lg lg:text-[21px] leading-[1.45] text-[#141414]/90">
          <p>
            Меня зовут Амир, мой ник — <strong>Tw1x</strong>, мне 14 лет. Сейчас я
            занимаюсь учёбой, программированием и углублённым изучением физики — мне
            близко всё, что связано с математикой: алгебра, геометрия и информатика.
          </p>
          <p className="text-neutral-600 text-sm sm:text-base lg:text-lg">
            За плечами — опыт фриланса и свой проект на 200+ людей, 1-е разряды по боксу
            и шахматам, олимпиадные призовые места и соревновательные лиги по Block
            Strike.
          </p>
        </div>
      </div>

      {/* 4-column numbered cards grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {DOMAINS.map((item, idx) => (
          <article
            key={item.num}
            className={`group flex flex-col justify-between p-6 md:p-7 min-h-[380px] border-b xl:border-b-0 border-black/10 hover:bg-[#fafaf8] transition-colors ${
              idx < 3 ? "xl:border-r" : ""
            } ${idx % 2 === 0 ? "sm:border-r xl:border-r" : ""}`}
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl sm:text-2xl font-medium tracking-tight leading-snug text-[#141414] max-w-[210px]">
                {item.title}
              </h3>
              <span className="font-mono text-[10px] text-neutral-400 pt-1">
                {item.num}
              </span>
            </div>

            <div className="my-6">{item.artwork}</div>

            <div className="flex flex-col gap-3">
              <p className="font-mono text-[11px] leading-relaxed text-neutral-600 uppercase">
                {item.caption}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 border border-black/10 bg-white text-neutral-600"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom hairline prompt bar */}
      <div className="border-t border-black/10 px-6 md:px-10 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
        <span>ДОМАШНИХ ПИТОМЦЕВ НЕТ · ПОЛНЫЙ ФОКУС НА УЧЁБЕ, КОДЕ И ИГРЕ</span>
        <a
          href="#contact"
          className="text-[#141414] hover:text-[#ff5c00] transition-colors font-medium"
        >
          ОБСУДИТЬ ПРОЕКТ ИЛИ ЛИГУ →
        </a>
      </div>
    </section>
  );
}
