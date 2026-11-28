import React from "react";
import type { Lang } from "@/data/watches";

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="bg-[#11100E] text-[#F6F1E7] border-t border-[#2A2622] py-16">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#2A2622]">
          <div className="md:col-span-5 space-y-4">
            <span className="font-editorial text-2xl tracking-[0.2em] text-[#FAF7F2] block whitespace-nowrap">
              VALMONT &amp; FILS
            </span>
            <p className="text-sm text-[#A69C8F] leading-relaxed max-w-sm font-light">
              {lang === "en"
                ? "Independent haute horlogerie manufacture in the Val-de-Travers valley. Designing, finishing, and regulating proprietary calibres by hand since 1894."
                : "Независимая мануфактура высокого часового искусства в долине Валь-де-Травер. Ручная разработка, сборка и регулировка собственных калибров с 1894 года."}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs uppercase tracking-[0.18em]">
            <p className="text-[#787066] mb-3">
              {lang === "en" ? "Navigation" : "Разделы"}
            </p>
            <a
              href="#top"
              className="block text-[#D8CFC2] hover:text-[#C45C39] transition-colors"
            >
              {lang === "en" ? "Manufacture" : "Мануфактура"}
            </a>
            <a
              href="#caliber-3d"
              className="block text-[#D8CFC2] hover:text-[#C45C39] transition-colors"
            >
              {lang === "en" ? "3D Calibre" : "Механика 3D"}
            </a>
            <a
              href="#collection"
              className="block text-[#D8CFC2] hover:text-[#C45C39] transition-colors"
            >
              {lang === "en" ? "Collection" : "Коллекция"}
            </a>
            <a
              href="#craftsmanship"
              className="block text-[#D8CFC2] hover:text-[#C45C39] transition-colors"
            >
              {lang === "en" ? "Craftsmanship" : "Ремесло"}
            </a>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm text-[#A69C8F]">
            <p className="text-xs uppercase tracking-[0.18em] text-[#787066] mb-3">
              {lang === "en" ? "Fleurier, Switzerland" : "Флерье, Швейцария"}
            </p>
            <p>Rue du Temple 14, 2114 Fleurier</p>
            <p>Canton de Neuchâtel, Suisse</p>
            <p className="pt-1 text-[#FAF7F2] tabular-nums font-medium">
              +41 32 861 44 00
            </p>
            <p className="text-[#A69C8F]">concierge@valmont-horlogerie.ch</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#787066]">
          <p>
            {lang === "en"
              ? "© 2026 Manufacture Valmont & Fils SA. All rights reserved."
              : "© 2026 Manufacture Valmont & Fils SA. Все права защищены."}
          </p>
          <p className="tracking-[0.14em] uppercase">
            Poinçon de Fleurier · Swiss Made
          </p>
        </div>
      </div>
    </footer>
  );
}
