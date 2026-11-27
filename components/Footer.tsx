import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#0D1520] text-[#D7E0EC] border-t border-[#1D2B3E] py-16">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1E2C40]">
          <div className="md:col-span-5 space-y-4">
            <span className="font-editorial text-2xl tracking-[0.2em] text-[#FAF8F4] block whitespace-nowrap">
              VALMONT &amp; FILS
            </span>
            <p className="text-sm text-[#8CA0BA] leading-relaxed max-w-sm font-light">
              Независимая мануфактура высокого часового искусства в долине
              Валь-де-Травер. Ручная разработка, сборка и регулировка
              собственных калибров с 1894 года.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3 text-xs uppercase tracking-[0.18em]">
            <p className="text-[#6F849F] mb-3">Разделы</p>
            <a
              href="#collection"
              className="block text-[#C5D1E0] hover:text-[#FAF8F4] transition-colors"
            >
              Коллекция 2026
            </a>
            <a
              href="#caliber-3d"
              className="block text-[#C5D1E0] hover:text-[#FAF8F4] transition-colors"
            >
              Калибр VF-09 3D
            </a>
            <a
              href="#craftsmanship"
              className="block text-[#C5D1E0] hover:text-[#FAF8F4] transition-colors"
            >
              Хроника отделки
            </a>
            <a
              href="#salons"
              className="block text-[#C5D1E0] hover:text-[#FAF8F4] transition-colors"
            >
              Салоны и бронь
            </a>
          </div>

          <div className="md:col-span-4 space-y-2 text-sm text-[#9FB0C7]">
            <p className="text-xs uppercase tracking-[0.18em] text-[#6F849F] mb-3">
              Мануфактура
            </p>
            <p>Rue du Temple 14, 2114 Fleurier</p>
            <p>Canton de Neuchâtel, Suisse</p>
            <p className="pt-1 text-[#D7E0EC] tabular-nums">+41 32 861 44 00</p>
            <p className="text-[#8CA0BA]">concierge@valmont-horlogerie.ch</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6F849F]">
          <p>© 2026 Manufacture Valmont &amp; Fils SA. Все права защищены.</p>
          <p className="tracking-[0.14em] uppercase">
            Poinçon de Fleurier · Swiss Made
          </p>
        </div>
      </div>
    </footer>
  );
}
