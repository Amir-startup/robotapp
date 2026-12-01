"use client";

import { useEffect, useState } from "react";

interface ArchiveFolder {
  id: string;
  fileNo: string;
  tabLabel: string;
  tabOffsetPct: number;
  category: string;
  title: string;
  subtitle: string;
  stamp: string;
  href: string;
  folderBg: string;
  folderBackBg: string;
  textClass: string;
  accentColor: string;
  docPreviewLines: string[];
  details: string[];
  facts: { label: string; value: string }[];
}

const ARCHIVE_FOLDERS: ArchiveFolder[] = [
  {
    id: "tiktok",
    fileNo: "№ 07",
    tabLabel: "TIKTOK // 2 АККА",
    tabOffsetPct: 6,
    category: "Медиа и стриминг",
    title: "TikTok · 2 аккаунта и старт со стримов",
    subtitle: "Забросил стриминг на старте из-за нехватки времени — заметили за скилл",
    stamp: "ARCHIVE // MEDIA",
    href: "#esports",
    folderBg: "#d6cbf8",
    folderBackBg: "#c1b2ee",
    textClass: "text-[#141414]",
    accentColor: "#5b35d5",
    docPreviewLines: ["TIKTOK: 2 АККАУНТА", "EX-STREAMER · НЕТ ВРЕМЕНИ"],
    details: [
      "Веду 2 аккаунта в TikTok.",
      "Был бывшим стримером, но забросил на начальном пути, так как не хватает времени совмещать стримы с учёбой и турнирами.",
      "Именно из-за моего высокого скилла в Block Strike меня порекомендовали, и дальше я пошёл участвовать в лигах.",
    ],
    facts: [
      { label: "АККАУНТЫ", value: "2 в TikTok" },
      { label: "СТРИМИНГ", value: "На паузе" },
      { label: "БУСТ", value: "Инвайт за скилл" },
    ],
  },
  {
    id: "freelance",
    fileNo: "№ 06",
    tabLabel: "ФРИЛАНС // 200+",
    tabOffsetPct: 24,
    category: "Опыт и проекты",
    title: "Бывший фрилансер · Проект на 200+ людей",
    subtitle: "Создал собственный проект, где собралось больше 200 участников",
    stamp: "200+ USERS",
    href: "#about",
    folderBg: "#eadbc0",
    folderBackBg: "#d8c4a1",
    textClass: "text-[#141414]",
    accentColor: "#ff5c00",
    docPreviewLines: ["PROJECT USERS: 200+", "STATUS: BUILT & LAUNCHED"],
    details: [
      "Работал на фрилансе, получил практический опыт разработки и работы с людьми.",
      "Создал собственный проект, на котором собралось более 200 человек.",
      "Сейчас фокус перенесён на учёбу, программирование и изучение физики.",
    ],
    facts: [
      { label: "АУДИТОРИЯ", value: "200+ человек" },
      { label: "ОПЫТ", value: "Экс-фрилансер" },
      { label: "СЕЙЧАС", value: "Код и физика" },
    ],
  },
  {
    id: "chess",
    fileNo: "№ 05",
    tabLabel: "ШАХМАТЫ // 1Р",
    tabOffsetPct: 44,
    category: "Интеллект и турниры",
    title: "Шахматы · 1-й разряд",
    subtitle: "Выступал за школу на городских и областных турнирах",
    stamp: "1 РАЗРЯД",
    href: "#highlights",
    folderBg: "#212226",
    folderBackBg: "#151618",
    textClass: "text-white",
    accentColor: "#b8f28a",
    docPreviewLines: ["RANK: 1 РАЗРЯД", "ГОРОД И ОБЛАСТЬ ЗА ШКОЛУ"],
    details: [
      "Имею 1-й разряд по шахматам.",
      "Регулярно защищал честь школы на городских и областных шахматных турнирах.",
      "Привык просчитывать комбинации на несколько ходов вперёд — это помогает и в программировании, и в тактических шутерах.",
    ],
    facts: [
      { label: "РАЗРЯД", value: "1-й разряд" },
      { label: "УРОВЕНЬ", value: "Город и область" },
      { label: "КОМАНДА", value: "За школу" },
    ],
  },
  {
    id: "olympiads",
    fileNo: "№ 04",
    tabLabel: "ОЛИМПИАДЫ // 1–2",
    tabOffsetPct: 62,
    category: "Точные науки",
    title: "Алгебра, Физика, Геометрия, Информатика",
    subtitle: "1–2 места на олимпиадах по алгебре и математике",
    stamp: "1–2 МЕСТА",
    href: "#about",
    folderBg: "#d6eef4",
    folderBackBg: "#bce0ea",
    textClass: "text-[#141414]",
    accentColor: "#0077cc",
    docPreviewLines: ["ОЛИМПИАДЫ: 1–2 МЕСТА", "ФИЗИКА · АЛГЕБРА · КОД"],
    details: [
      "Занимал 1–2 места на олимпиадах именно по алгебре и математике.",
      "Глубоко увлекаюсь физикой, алгеброй, информатикой и геометрией — всем, что связано с математикой.",
      "Сейчас активно совмещаю школьную учёбу, физику и разработку.",
    ],
    facts: [
      { label: "ОЛИМПИАДЫ", value: "1–2 места" },
      { label: "ПРОФИЛЬ", value: "Алгебра и матем." },
      { label: "ИНТЕРЕС", value: "Физика · ИКТ" },
    ],
  },
  {
    id: "boxing",
    fileNo: "№ 03",
    tabLabel: "БОКС // 1 РАЗРЯД",
    tabOffsetPct: 16,
    category: "Спорт и характер",
    title: "Бокс · 2 место на городе в 12 лет",
    subtitle: "С детства в боевых искусствах, присвоен 1-й разряд",
    stamp: "2 МЕСТО · 1Р",
    href: "#highlights",
    folderBg: "#f26322",
    folderBackBg: "#d94f12",
    textClass: "text-[#141414]",
    accentColor: "#141414",
    docPreviewLines: ["ВОЗРАСТ: 12 ЛЕТ", "2 МЕСТО НА ГОРОДЕ · 1Р"],
    details: [
      "В детстве занимался боевыми искусствами, что заложило базу выносливости и дисциплины.",
      "Когда исполнилось 12 лет, занял 2 место по боксу на городских соревнованиях.",
      "За этот результат получил/присвоил себе 1-й разряд по боксу.",
    ],
    facts: [
      { label: "ВОЗРАСТ", value: "В 12 лет" },
      { label: "ТУРНИР", value: "2 место (город)" },
      { label: "ЗВАНИЕ", value: "1-й разряд" },
    ],
  },
  {
    id: "code",
    fileNo: "№ 02",
    tabLabel: "АМИР TW1X // КОД",
    tabOffsetPct: 38,
    category: "Главное досье",
    title: "Амир «Tw1x» · 14 лет · Программирование",
    subtitle: "Учёба, разработка и физика — без питомца, но с 100% фокусом",
    stamp: "DOSSIER // 14 Y.O.",
    href: "#about",
    folderBg: "#1e342b",
    folderBackBg: "#14241e",
    textClass: "text-[#eefaf3]",
    accentColor: "#b8f28a",
    docPreviewLines: ["ИМЯ: АМИР (TW1X)", "ВОЗРАСТ: 14 ЛЕТ · БЕЗ ПИТОМЦА"],
    details: [
      "Меня зовут Амир, мой псевдоним — Tw1x, мне 14 лет.",
      "Сейчас занимаюсь учёбой, программированием и изучением физики.",
      "Домашнего питомца нет — весь фокус направлен на знания, проекты и соревнования.",
    ],
    facts: [
      { label: "ПСЕВДОНИМ", value: "Tw1x" },
      { label: "ВОЗРАСТ", value: "14 лет" },
      { label: "ПИТОМЕЦ", value: "Нету" },
    ],
  },
  {
    id: "esports",
    fileNo: "№ 01",
    tabLabel: "ACL & CISCUP // BS",
    tabOffsetPct: 58,
    category: "Киберспорт",
    title: "BLOCK STRIKE · Лиги ACL & CISCUP",
    subtitle: "Аналог CS2 в Roblox · Призовые места с командой во всех лигах",
    stamp: "TOP ROSTER",
    href: "#esports",
    folderBg: "#17171a",
    folderBackBg: "#0d0d0f",
    textClass: "text-white",
    accentColor: "#ff3838",
    docPreviewLines: ["LEAGUES: ACL · CISCUP", "PRIZE PLACES + ПРАКИ"],
    details: [
      "Известный игрок в лигах по типу ACL и CISCUP по игре Block Strike (аналог Counter-Strike 2 в Roblox).",
      "Сильный командный игрок: занимали с командой призовые места.",
      "Играем тренировочные турниры (праки) и участвуем во всех возможных лигах.",
    ],
    facts: [
      { label: "ИГРА", value: "Block Strike" },
      { label: "ЛИГИ", value: "ACL, CISCUP и др." },
      { label: "СТАТУС", value: "Призовые места" },
    ],
  },
];

function RotatingCupidBadge() {
  return (
    <a
      href="#kinetic"
      title="Перейти к 3D витрине: Портфолио Кьюпика"
      className="group relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center select-none"
    >
      {/* Continuously rotating outer circular typography ring */}
      <svg
        viewBox="0 0 180 180"
        className="w-full h-full animate-spin-slow group-hover:scale-105 transition-transform duration-300"
      >
        <defs>
          <path
            id="cupidSealPath"
            d="M 90, 90 m -66, 0 a 66,66 0 1,1 132,0 a 66,66 0 1,1 -132,0"
          />
        </defs>
        <circle
          cx="90"
          cy="90"
          r="84"
          fill="rgba(255,255,255,0.55)"
          stroke="rgba(20,20,20,0.16)"
          strokeWidth="1"
        />
        <text
          fill="#141414"
          fontSize="11.2"
          fontWeight="600"
          letterSpacing="2.3"
          className="font-mono uppercase"
        >
          <textPath href="#cupidSealPath" startOffset="0%">
            ПОРТФОЛИО КЬЮПИКА ★ АМИР TW1X ★
          </textPath>
        </text>
      </svg>

      {/* Inner counter-rotating dashed orbital ring */}
      <div className="pointer-events-none absolute w-20 h-20 rounded-full border border-dashed border-[#ff5c00]/70 animate-spin-reverse" />

      {/* Center 3D continuously rotating core */}
      <div className="pointer-events-none absolute w-12 h-12 rounded-full bg-[#141414] text-white flex flex-col items-center justify-center shadow-lg animate-orbit-3d">
        <span className="font-mono text-[8px] text-[#b8f28a] tracking-widest">
          КЬЮПИК
        </span>
        <span className="font-mono text-[9px] font-bold">TW1X</span>
      </div>
    </a>
  );
}

export function HeroStack() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const activeFolder =
    hoveredIdx !== null
      ? ARCHIVE_FOLDERS[hoveredIdx]
      : ARCHIVE_FOLDERS[ARCHIVE_FOLDERS.length - 1];

  const openedFolder = openIdx !== null ? ARCHIVE_FOLDERS[openIdx] : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIdx(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-48px)] w-full bg-[#eae8e2] border-b border-black/10 flex flex-col justify-between overflow-hidden px-4 md:px-8 py-6"
    >
      {/* Ambient studio lighting blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[420px] h-[420px] rounded-full bg-[#cbbcf6]/35 blur-3xl animate-aurora"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[380px] h-[380px] rounded-full bg-[#c6f1f7]/45 blur-3xl animate-aurora"
        style={{ animationDelay: "3s" }}
      />

      {/* Tactile paper grain & dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 paper-grain"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.16) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Registration corner marks */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-4 left-4 w-3 h-3 border-t border-l border-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute top-4 right-4 w-3 h-3 border-t border-r border-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute bottom-4 left-4 w-3 h-3 border-b border-l border-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute bottom-4 right-4 w-3 h-3 border-b border-r border-black/25"
      />

      {/* Mobile header with rotating badge */}
      <div className="relative z-10 flex items-center justify-between md:hidden pb-4 gap-3">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-600">
            ПОРТФОЛИО КЬЮПИКА // TW1X
          </p>
          <h1 className="text-xl font-semibold tracking-tight text-[#141414]">
            Амир «Tw1x»
          </h1>
        </div>
        <RotatingCupidBadge />
      </div>

      {/* Main 3-column Physical Archive Cabinet stage */}
      <div className="relative z-10 flex-1 grid grid-cols-1 md:grid-cols-[200px_1fr_200px] lg:grid-cols-[240px_1fr_240px] items-center gap-6 max-w-[1400px] w-full mx-auto">
        {/* Left info */}
        <div className="hidden md:flex flex-col gap-2 self-center">
          <div className="inline-flex items-center gap-1.5 bg-[#141414] text-white px-2.5 py-1 w-fit font-mono text-[9px] uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff8fe5] animate-pulse" />
            <span>ПОРТФОЛИО КЬЮПИКА</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-1">
            {activeFolder.fileNo} · {activeFolder.category}
          </span>
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight text-[#141414]">
            Амир «Tw1x»
          </h1>
          <p className="text-xs text-neutral-600 leading-relaxed max-w-[210px]">
            Наведи на папку, чтобы выдвинуть листы, или нажми, чтобы раскрыть архивное
            дело на столе.
          </p>
          <div className="mt-1 inline-flex items-center gap-1.5 font-mono text-[10px] text-[#141414] bg-white/75 border border-black/10 px-2.5 py-1 w-fit shadow-xs">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: activeFolder.accentColor }}
            />
            <span>{activeFolder.stamp}</span>
          </div>
        </div>

        {/* Center 3D Physical Archive Folders Stack */}
        <div
          className="relative flex flex-col items-center justify-center py-6 md:py-4"
          style={{ perspective: "1300px" }}
        >
          <div className="w-full max-w-[560px] flex flex-col items-center">
            {ARCHIVE_FOLDERS.map((folder, idx) => {
              const isHovered = hoveredIdx === idx;
              const isAnyHovered = hoveredIdx !== null;
              const widthPercent = 72 + idx * 4.5;
              const overlapMargin = idx === 0 ? 0 : -14;

              return (
                <button
                  key={folder.id}
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() => setOpenIdx(idx)}
                  style={{
                    width: `${Math.min(widthPercent, 100)}%`,
                    marginTop: `${overlapMargin}px`,
                    zIndex: isHovered ? 40 : idx + 1,
                    transform: isHovered
                      ? "translateY(-18px) scale(1.025)"
                      : isAnyHovered && hoveredIdx !== null && idx > hoveredIdx
                      ? "translateY(14px)"
                      : "translateY(0px)",
                  }}
                  className="group relative text-left cursor-pointer transition-all duration-500 transition-paper preserve-3d focus:outline-none"
                >
                  {/* 1. Back cover + die-cut physical top tab */}
                  <div
                    style={{ backgroundColor: folder.folderBackBg }}
                    className="relative h-6 w-full rounded-t-sm border-x border-t border-black/20 paper-grain"
                  >
                    <div
                      style={{
                        left: `${folder.tabOffsetPct}%`,
                        backgroundColor: folder.folderBackBg,
                      }}
                      className={`absolute -top-5 h-5 px-2.5 flex items-center gap-1.5 rounded-t-md border-x border-t border-black/25 shadow-[0_-2px_6px_rgba(0,0,0,0.06)] ${folder.textClass}`}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: folder.accentColor }}
                      />
                      <span className="font-mono text-[9px] font-semibold uppercase tracking-wider whitespace-nowrap">
                        {folder.tabLabel}
                      </span>
                    </div>
                  </div>

                  {/* 2. Inner crisp paper sheets peeking out & sliding UP on hover */}
                  <div className="relative w-full h-0 overflow-visible">
                    <div
                      style={{
                        transform: isHovered
                          ? "translateY(-26px) rotate(-1.6deg)"
                          : "translateY(-6px) rotate(-0.4deg)",
                      }}
                      className="pointer-events-none absolute left-[7%] right-[14%] top-0 h-14 bg-[#fcfaf5] border border-black/15 paper-sheet-shadow transition-all duration-500 transition-paper px-3 py-1.5"
                    >
                      <div className="h-1.5 w-20 bg-neutral-200 mb-1.5" />
                      <div className="font-mono text-[8px] uppercase tracking-wider text-neutral-500 truncate">
                        {folder.docPreviewLines[0]}
                      </div>
                    </div>

                    <div
                      style={{
                        transform: isHovered
                          ? "translateY(-34px) rotate(1.4deg)"
                          : "translateY(-9px) rotate(0.5deg)",
                      }}
                      className="pointer-events-none absolute left-[18%] right-[6%] top-0 h-16 bg-white border border-black/15 paper-sheet-shadow transition-all duration-500 transition-paper px-3 py-2 flex flex-col justify-between"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[8px] font-semibold uppercase tracking-wider text-[#141414]">
                          {folder.docPreviewLines[1]}
                        </span>
                        <span className="w-3 h-4 rounded-full border border-neutral-400 -mt-3 bg-transparent" />
                      </div>
                      <div className="space-y-1">
                        <div className="h-px w-full bg-sky-200/70" />
                        <div className="h-px w-4/5 bg-sky-200/70" />
                      </div>
                    </div>
                  </div>

                  {/* 3. Front hinged folder pocket flap */}
                  <div
                    style={{
                      backgroundColor: folder.folderBg,
                      transformOrigin: "bottom center",
                      transform: isHovered
                        ? "perspective(900px) rotateX(-24deg)"
                        : "perspective(900px) rotateX(-4deg)",
                    }}
                    className={`relative z-20 w-full border border-black/20 rounded-b-sm px-4 py-3.5 sm:px-5 sm:py-4 folder-pocket-shadow paper-grain transition-all duration-500 transition-paper ${folder.textClass}`}
                  >
                    <div className="absolute top-1.5 left-3 right-3 h-px bg-black/10" />

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider opacity-75">
                          <span>{folder.fileNo}</span>
                          <span>·</span>
                          <span>{folder.category}</span>
                        </div>
                        <h2 className="text-sm sm:text-base font-semibold tracking-tight truncate mt-0.5">
                          {folder.title}
                        </h2>
                        <p className="text-[11px] opacity-80 truncate mt-0.5">
                          {folder.subtitle}
                        </p>
                      </div>

                      <div className="shrink-0 flex flex-col items-end gap-1">
                        <span
                          style={{ borderColor: folder.accentColor }}
                          className="font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 border border-dashed bg-white/15"
                        >
                          {folder.stamp}
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-wider opacity-60 group-hover:opacity-100 transition-opacity">
                          ОТКРЫТЬ ↗
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column with continuous rotating seal "ПОРТФОЛИО КЬЮПИКА" */}
        <div className="hidden md:flex flex-col items-end text-right self-center gap-4">
          <RotatingCupidBadge />
          <div>
            <span className="text-sm font-medium text-[#141414] block">
              7 архивных папок
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mt-1 block">
              Кликни по папке для открытия
            </span>
          </div>
        </div>
      </div>

      {/* Bottom edge bar */}
      <div className="relative z-10 flex items-end justify-between pt-6 max-w-[1400px] w-full mx-auto">
        <div className="font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-neutral-600 leading-snug">
          <div>ПОРТФОЛИО КЬЮПИКА // АМИР · TW1X · 14 ЛЕТ</div>
          <div>НАЖМИ НА ЛЮБУЮ ПАПКУ, ЧТОБЫ ДОСТАТЬ ДОКУМЕНТЫ</div>
        </div>

        <a
          href="#kinetic"
          className="inline-flex items-center gap-2 bg-white border border-black/20 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-[#141414] hover:bg-[#141414] hover:text-white transition-colors shadow-xs"
        >
          <span className="w-1.5 h-1.5 bg-[#ff5c00]" />
          <span>3D ВИТРИНА ↓</span>
        </a>
      </div>

      {/* REALISTIC OPENED DESK ARCHIVE FOLDER MODAL */}
      {openedFolder && openIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenIdx(null)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl animate-desk-open"
          >
            <div className="flex items-end justify-between px-4">
              <div
                style={{ backgroundColor: openedFolder.folderBackBg }}
                className={`px-4 py-1.5 rounded-t-md border-x border-t border-black/30 font-mono text-[10px] font-semibold uppercase tracking-wider ${openedFolder.textClass}`}
              >
                {openedFolder.fileNo} · {openedFolder.tabLabel}
              </div>
              <button
                type="button"
                onClick={() => setOpenIdx(null)}
                className="bg-white border border-black/20 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#141414] hover:bg-[#141414] hover:text-white transition-colors cursor-pointer"
              >
                ЗАКРЫТЬ ПАПКУ [ESC]
              </button>
            </div>

            <div
              style={{ backgroundColor: openedFolder.folderBg }}
              className="relative grid grid-cols-1 md:grid-cols-2 border border-black/30 shadow-2xl paper-grain overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 z-20"
                style={{
                  background:
                    "linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,0.16) 50%, rgba(0,0,0,0))",
                }}
              />

              <div
                className={`relative p-6 sm:p-8 flex flex-col justify-between gap-6 border-b md:border-b-0 md:border-r border-black/15 ${openedFolder.textClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-wider opacity-75">
                      ДЕЛО // {openedFolder.fileNo}
                    </span>
                    <span
                      style={{ borderColor: openedFolder.accentColor }}
                      className="font-mono text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 border-2 border-dashed -rotate-2 bg-white/15"
                    >
                      {openedFolder.stamp}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight mt-4">
                    {openedFolder.title}
                  </h3>
                  <p className="text-sm opacity-85 mt-2 leading-relaxed">
                    {openedFolder.subtitle}
                  </p>
                </div>

                <div className="bg-black/10 border border-black/15 p-4 backdrop-blur-xs">
                  <div className="font-mono text-[9px] uppercase tracking-wider opacity-70 mb-2">
                    КЛЮЧЕВЫЕ ДАННЫЕ КАРТОЧКИ
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {openedFolder.facts.map((fact) => (
                      <div
                        key={fact.label}
                        className="bg-white/85 text-[#141414] p-2 border border-black/10"
                      >
                        <div className="font-mono text-[8px] uppercase text-neutral-500">
                          {fact.label}
                        </div>
                        <div className="font-mono text-[10px] font-semibold mt-0.5">
                          {fact.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7 flex flex-col justify-between bg-black/5">
                <div className="relative bg-[#fcfaf5] text-[#141414] border border-black/15 p-5 sm:p-6 paper-sheet-shadow animate-sheet-unfold">
                  <div className="absolute -top-2.5 right-6 w-4 h-7 rounded-full border-2 border-neutral-400 bg-transparent pointer-events-none" />

                  <div className="flex items-center justify-between border-b border-black/10 pb-3 mb-4 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                    <span>ПОРТФОЛИО КЬЮПИКА // АМИР «TW1X»</span>
                    <span>14 ЛЕТ</span>
                  </div>

                  <ul className="space-y-3 text-sm leading-relaxed text-[#141414]">
                    {openedFolder.details.map((line, i) => (
                      <li key={line} className="flex items-start gap-2.5">
                        <span className="font-mono text-[10px] text-neutral-400 pt-1">
                          0{i + 1}
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-sky-200/80 flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={openedFolder.href}
                      onClick={() => setOpenIdx(null)}
                      className="inline-flex items-center gap-2 bg-[#141414] text-white font-mono text-[10px] uppercase tracking-wider px-3.5 py-2 hover:bg-[#ff5c00] transition-colors"
                    >
                      <span>ПЕРЕЙТИ К РАЗДЕЛУ</span>
                      <span>↓</span>
                    </a>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenIdx(
                            (openIdx - 1 + ARCHIVE_FOLDERS.length) %
                              ARCHIVE_FOLDERS.length
                          )
                        }
                        className="font-mono text-[10px] uppercase px-2.5 py-1.5 border border-black/15 bg-white hover:bg-neutral-100 cursor-pointer"
                      >
                        ← ПРЕД
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenIdx((openIdx + 1) % ARCHIVE_FOLDERS.length)
                        }
                        className="font-mono text-[10px] uppercase px-2.5 py-1.5 border border-black/15 bg-white hover:bg-neutral-100 cursor-pointer"
                      >
                        СЛЕД →
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
