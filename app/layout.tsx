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
  themeColor: "#F5F1EA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Valmont & Fils: Мануфактура высокого часового искусства, Флерье",
  description:
    "Независимая швейцарская мануфактура Valmont & Fils. Механические калибры с парящим турбийоном, вечным календарем и двойным хронографом, выполненные в платине 950 и золоте 18К.",
  keywords: [
    "Valmont & Fils",
    "швейцарские часы люкс",
    "парящий турбийон",
    "мануфактурный калибр",
    "платиновые часы",
    "высокое часовое искусство",
    "купить швейцарские часы",
  ],
  authors: [{ name: "Manufacture Valmont & Fils, Fleurier" }],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: "Valmont & Fils",
    title: "Valmont & Fils: Архитектура механической вечности",
    description:
      "Коллекция мануфактурных часов из Флерье. Интерактивная 3D-деконструкция калибра VF-09, ручная фаска и двойная сборка механизма.",
    images: [
      {
        url: withBasePath("/images/hero-tourbillon.webp"),
        width: 1600,
        height: 900,
        alt: "Valmont & Fils Tourbillon Céleste в корпусе из платины 950",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Valmont & Fils: Высокое часовое искусство из Флерье",
    description:
      "Независимая швейцарская мануфактура. Калибр VF-09 с парящим турбийоном, 314 деталей, запас хода 72 часа.",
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
      <body className="min-h-full flex flex-col bg-[#F5F1EA] text-[#0E1622] selection:bg-[#1F4778] selection:text-[#FAF8F4]">
        {children}
      </body>
    </html>
  );
}
