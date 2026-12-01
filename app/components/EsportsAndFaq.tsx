"use client";

import { useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: "Что за лиги ACL и CISCUP и почему именно Block Strike?",
    a: "Block Strike — это динамичный тактический шутер, аналог Counter-Strike 2, но в Roblox. Я сильный командный игрок: нас знают в лигах вроде ACL и CISCUP, мы занимали призовые места с командой, играем тренировочные турниры и участвуем во всех возможных лигах.",
  },
  {
    q: "Как ты вообще попал в киберспортивные лиги?",
    a: "Сначала я пробовал стримить, но забросил стриминг на самом старте из-за нехватки времени. Зато меня заметили и порекомендовали за мой игровой скилл — после этого я пошёл играть в лиги и начал стабильно выступать с командой.",
  },
  {
    q: "Как у тебя обстоят дела с учёбой, физикой и олимпиадами?",
    a: "Сейчас я уделяю максимум времени учёбе, программированию и изучению физики. Больше всего люблю физику, алгебру, информатику и геометрию — всё, что связано с математикой. На олимпиадах по алгебре и математике занимал 1–2 места.",
  },
  {
    q: "Расскажи про опыт в боксе, шахматах и фрилансе.",
    a: "В детстве я ходил на боевые искусства, а в 12 лет занял 2 место по боксу на городе и получил 1-й разряд. Также играю в шахматы — у меня 1-й разряд, выступал за школу на городских и областных турнирах. Кроме того, был фрилансером и создал собственный проект, где собралось более 200 людей.",
  },
  {
    q: "Есть ли у тебя соцсети или домашний питомец?",
    a: "У меня есть 2 аккаунта в TikTok. А вот домашнего питомца нет — всё свободное время уходит на код, точные науки и командные турниры.",
  },
];

type ShowcaseTab = "leagues" | "path" | "tiktok";

export function EsportsAndFaq() {
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [tab, setTab] = useState<ShowcaseTab>("leagues");
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="esports" className="w-full bg-white border-b border-black/10">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* LEFT HALF: Lavender Showreel / Esports Panel matching 0:23-0:24 */}
        <div className="bg-[#cbbcf6] p-6 md:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-black/10 flex flex-col justify-between gap-10">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#141414]/70">
              {"// BLOCK STRIKE · CS2 В ROBLOX"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight leading-snug text-[#141414] mt-3 max-w-md">
              Известный игрок в лигах ACL и CISCUP — призовые места и практика во всех
              турнирах.
            </h2>
          </div>

          {/* Interactive Dark Window Mockup inside the Lavender block */}
          <div className="bg-[#141414] text-white border border-black/20 shadow-xl overflow-hidden">
            {/* Window header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 font-mono text-[10px] uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ff5c00]" />
                <span className="w-2 h-2 rounded-full bg-[#b8f28a]" />
                <span className="text-neutral-400 ml-1">TW1X_ESPORTS_DOSSIER.EXE</span>
              </div>
              <span className="text-[#cbbcf6]">ROBLOX // BS</span>
            </div>

            {/* Interactive tabs */}
            <div className="grid grid-cols-3 border-b border-white/10 font-mono text-[10px] uppercase tracking-wider">
              <button
                type="button"
                onClick={() => setTab("leagues")}
                className={`py-2.5 px-3 text-center transition-colors cursor-pointer ${
                  tab === "leagues"
                    ? "bg-white text-[#141414] font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                ACL & CISCUP
              </button>
              <button
                type="button"
                onClick={() => setTab("path")}
                className={`py-2.5 px-3 text-center border-x border-white/10 transition-colors cursor-pointer ${
                  tab === "path"
                    ? "bg-white text-[#141414] font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                ПУТЬ В ЛИГИ
              </button>
              <button
                type="button"
                onClick={() => setTab("tiktok")}
                className={`py-2.5 px-3 text-center transition-colors cursor-pointer ${
                  tab === "tiktok"
                    ? "bg-white text-[#141414] font-semibold"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                TIKTOK ×2
              </button>
            </div>

            {/* Tab content */}
            <div className="p-5 sm:p-6 min-h-[210px] flex flex-col justify-between gap-5">
              {tab === "leagues" && (
                <>
                  <div className="flex flex-col gap-2">
                    <span className="inline-block w-fit bg-[#b8f28a] text-[#141414] font-mono text-[10px] font-semibold px-2 py-0.5">
                      PRIZE ROSTER // ACTIVE
                    </span>
                    <h3 className="text-lg sm:text-xl font-medium tracking-tight">
                      Сильный командный игрок во всех лигах
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      Участвую с командой в ACL, CISCUP и других турнирах по Block
                      Strike (аналог CS2 в Roblox). Регулярно играем тренировочные
                      турниры и занимаем призовые места.
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
                    <div>
                      <div className="text-neutral-500">ЛИГИ</div>
                      <div className="text-white mt-0.5">ACL · CISCUP</div>
                    </div>
                    <div>
                      <div className="text-neutral-500">ФОРМАТ</div>
                      <div className="text-white mt-0.5">5V5 · ПРАКИ</div>
                    </div>
                    <div>
                      <div className="text-neutral-500">РЕЗУЛЬТАТ</div>
                      <div className="text-[#b8f28a] mt-0.5">ПРИЗОВЫЕ</div>
                    </div>
                  </div>
                </>
              )}

              {tab === "path" && (
                <>
                  <div className="flex flex-col gap-2">
                    <span className="inline-block w-fit bg-[#ff8fe5] text-[#141414] font-mono text-[10px] font-semibold px-2 py-0.5">
                      EX-STREAMER → LEAGUE PLAYER
                    </span>
                    <h3 className="text-lg sm:text-xl font-medium tracking-tight">
                      От стримов на старте — к рекомендациям за скилл
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      Раньше начинал стримить, но забросил в начале пути из-за нехватки
                      времени. Однако меня заметили и порекомендовали именно из-за моего
                      уровня игры — так я вышел на турнирную сцену лиг.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
                    <div>
                      <div className="text-neutral-500">СТРИМИНГ</div>
                      <div className="text-white mt-0.5">ПАУЗА (НЕТ ВРЕМЕНИ)</div>
                    </div>
                    <div>
                      <div className="text-neutral-500">ИНВАЙТ</div>
                      <div className="text-[#ff8fe5] mt-0.5">ЗА ИГРОВОЙ СКИЛЛ</div>
                    </div>
                  </div>
                </>
              )}

              {tab === "tiktok" && (
                <>
                  <div className="flex flex-col gap-2">
                    <span className="inline-block w-fit bg-[#c6f1f7] text-[#141414] font-mono text-[10px] font-semibold px-2 py-0.5">
                      MEDIA PRESENCE
                    </span>
                    <h3 className="text-lg sm:text-xl font-medium tracking-tight">
                      2 аккаунта в TikTok
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      Веду 2 аккаунта в TikTok. Основной фокус сейчас всё равно на учёбе,
                      программировании, физике и турнирной практике с командой.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10 font-mono text-[10px]">
                    <div>
                      <div className="text-neutral-500">TIKTOK</div>
                      <div className="text-white mt-0.5">2 АККАУНТА</div>
                    </div>
                    <div>
                      <div className="text-neutral-500">НИК</div>
                      <div className="text-[#c6f1f7] mt-0.5">TW1X</div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="font-mono text-[10px] uppercase tracking-wider text-[#141414]/70 flex items-center justify-between">
            <span>TW1X // COMPETITIVE ROSTER</span>
            <span>ALL POSSIBLE LEAGUES</span>
          </div>
        </div>

        {/* RIGHT HALF: FAQ Accordion + 2-column Specs + Contact Form */}
        <div id="faq" className="flex flex-col justify-between bg-white">
          <div className="p-6 md:p-10 lg:p-12 border-b border-black/10">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[#141414] mb-8">
              Ответы на главные
              <br />
              вопросы обо мне.
            </h2>

            <div className="divide-y divide-black/10 border-t border-b border-black/10">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-medium text-[#141414] group-hover:text-[#ff5c00] transition-colors">
                        {item.q}
                      </span>
                      <span className="font-mono text-sm text-neutral-500 shrink-0">
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-neutral-600 leading-relaxed pr-6">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 2-Column Colored Header Breakdown matching 0:24 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
              <div>
                <div className="bg-[#c6f1f7] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#141414] mb-3">
                  НАУКА И РАЗРАБОТКА
                </div>
                <ul className="space-y-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                  <li>+ ПРОГРАММИРОВАНИЕ (СЕЙЧАС В ФОКУСЕ)</li>
                  <li>+ ФИЗИКА И ИНФОРМАТИКА</li>
                  <li>+ АЛГЕБРА И ГЕОМЕТРИЯ</li>
                  <li>+ ОЛИМПИАДЫ: 1–2 МЕСТА</li>
                  <li>+ ФРИЛАНС-ПРОЕКТ: 200+ ЛЮДЕЙ</li>
                </ul>
              </div>

              <div>
                <div className="bg-[#ff8fe5] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#141414] mb-3">
                  СПОРТ И КИБЕРСПОРТ
                </div>
                <ul className="space-y-1.5 font-mono text-[10px] uppercase tracking-wider text-neutral-600">
                  <li>+ БОКС: 2 МЕСТО НА ГОРОДЕ (12 ЛЕТ)</li>
                  <li>+ БОКС: 1-Й РАЗРЯД</li>
                  <li>+ ШАХМАТЫ: 1-Й РАЗРЯД (ОБЛАСТЬ)</li>
                  <li>+ BLOCK STRIKE: ACL / CISCUP</li>
                  <li>+ TIKTOK: 2 АККАУНТА · БЕЗ ПИТОМЦА</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Minimalist Inline Contact Form matching 0:25 */}
          <div id="contact" className="p-6 md:p-10 lg:p-12 bg-[#fafaf8]">
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] mb-6">
              Есть вопрос или предложение?
              <br />
              Напиши мне.
            </h3>

            {submitted ? (
              <div className="bg-[#b8f28a] border border-black/15 p-5 flex flex-col gap-2">
                <div className="font-mono text-xs font-semibold uppercase tracking-wider text-[#141414]">
                  ✓ СООБЩЕНИЕ СФОРМИРОВАНО
                </div>
                <p className="text-sm text-[#141414]">
                  Спасибо, {name}! Я (Амир / Tw1x) увижу твоё сообщение по контакту{" "}
                  <span className="font-mono font-semibold">
                    {contact || "без контакта"}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setContact("");
                    setMessage("");
                  }}
                  className="mt-2 w-fit font-mono text-[10px] uppercase tracking-wider bg-[#141414] text-white px-3 py-1.5 cursor-pointer"
                >
                  ОТПРАВИТЬ ЕЩЁ
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Имя или ник"
                    className="w-full bg-transparent border-b border-black/20 py-2.5 text-sm text-[#141414] placeholder:text-neutral-400 focus:outline-none focus:border-[#141414] transition-colors"
                  />
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Telegram / Discord"
                    className="w-full bg-transparent border-b border-black/20 py-2.5 text-sm text-[#141414] placeholder:text-neutral-400 focus:outline-none focus:border-[#141414] transition-colors"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                  <input
                    type="text"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Сообщение (проект, турнир, прак или вопрос)"
                    className="flex-1 bg-transparent border-b border-black/20 py-2.5 text-sm text-[#141414] placeholder:text-neutral-400 focus:outline-none focus:border-[#141414] transition-colors"
                  />
                  <button
                    type="submit"
                    className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#141414] text-white font-mono text-[10px] uppercase tracking-wider px-5 py-2.5 hover:bg-[#ff5c00] transition-colors cursor-pointer"
                  >
                    <span>ОТПРАВИТЬ</span>
                    <span>→</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
