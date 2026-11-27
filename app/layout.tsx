import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { withBasePath } from "@/lib/assets";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-manrope",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://frenzlyss-sketch.github.io/valmont-horlogerie";

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Valmont & Fils: Мануфактура высокого часового искусства, Флерье",
  description:
    "Интерактивный фильм и коллекция швейцарской мануфактуры Valmont & Fils. Калибр VF-09 в 3D, парящий турбийон, оптическая лупа часовщика и ручная отделка из Флерье.",
  keywords: [
    "Valmont & Fils",
    "швейцарские часы люкс",
    "парящий турбийон 3D",
    "мануфактурный калибр",
    "платиновые часы",
    "высокое часовое искусство",
  ],
  authors: [{ name: "Manufacture Valmont & Fils, Fleurier" }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Valmont & Fils",
    title: "Valmont & Fils: Механический фильм в пяти актах",
    description:
      "Детализированная 3D-деконструкция калибра VF-09, светлая архитектурная эстетика и частная аллокация коллекционных моделей.",
    images: [
      {
        url: withBasePath("/images/hero-tourbillon.webp"),
        width: 1600,
        height: 900,
        alt: "Valmont & Fils Tourbillon Souverain в платине 950",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Valmont & Fils: Высокое часовое искусство из Флерье",
    description:
      "Мануфактурный калибр VF-09 с парящим турбийоном, 314 деталей, запас хода 72 часа.",
    images: [withBasePath("/images/hero-tourbillon.webp")],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${cormorant.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#1B1815] selection:bg-[#B45E3B] selection:text-[#FAF7F2]">
        {children}
      </body>
    </html>
  );
}
