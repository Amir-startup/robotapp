import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Портфолио Кьюпика | TW:1X — Амир (Разработка, Физика, Спорт, Лиги)",
  description:
    "Портфолио Кьюпика — личный сайт Амира (Tw1x), 14 лет: программирование, олимпиады по алгебре и математике, физика, 1 разряд по боксу и шахматам, лиги ACL и CISCUP по Block Strike.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-white text-[#141414] font-sans selection:bg-[#cbbcf6] selection:text-[#141414] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
