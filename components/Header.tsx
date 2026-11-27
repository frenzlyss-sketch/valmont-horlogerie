"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, Play, Pause } from "lucide-react";

const NAV_LINKS = [
  { href: "#caliber-3d", label: "3D Калибр" },
  { href: "#collection", label: "Монография" },
  { href: "#craftsmanship", label: "Мастерство" },
  { href: "#salons", label: "Салоны" },
];

interface HeaderProps {
  isFilmPlaying: boolean;
  onToggleFilm: () => void;
}

export default function Header({ isFilmPlaying, onToggleFilm }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-500 ${
        scrolled
          ? "bg-[#FAF7F2]/94 border-[#DCD3C2]"
          : "bg-[#FAF7F2]/85 border-transparent"
      } text-[#1B1815]`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="flex flex-col leading-none group focus:outline-none"
        >
          <span className="font-editorial text-xl sm:text-2xl tracking-[0.18em] font-medium whitespace-nowrap">
            VALMONT &amp; FILS
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] mt-1 text-[#5E564C] whitespace-nowrap">
            Fleurier · Depuis 1894
          </span>
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden lg:flex items-center gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] py-1 text-[#5E564C] hover:text-[#1B1815] border-b border-transparent hover:border-[#B45E3B] transition-all duration-300 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleFilm}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors duration-300 whitespace-nowrap cursor-pointer ${
              isFilmPlaying
                ? "border-[#B45E3B] bg-[#B45E3B] text-[#FAF7F2]"
                : "border-[#DCD3C2] bg-[#FFFDF9] text-[#1B1815] hover:border-[#B45E3B]"
            }`}
          >
            {isFilmPlaying ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#B45E3B]" />
            )}
            {isFilmPlaying ? "Пауза фильма" : "Режим фильма"}
          </button>

          <a
            href="#salons"
            className="inline-block text-xs uppercase tracking-[0.18em] px-5 py-2.5 border border-[#1B1815] text-[#1B1815] hover:bg-[#1B1815] hover:text-[#FAF7F2] transition-colors duration-300 whitespace-nowrap"
          >
            Частный визит
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Открыть меню"
          aria-expanded={mobileOpen}
          className="md:hidden p-2 focus:outline-none"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[#DCD3C2] bg-[#FAF7F2] px-6 py-6 space-y-4 text-[#1B1815]">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm uppercase tracking-[0.2em] py-2"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              onToggleFilm();
              setMobileOpen(false);
            }}
            className="w-full text-center text-xs uppercase tracking-[0.2em] py-3 bg-[#B45E3B] text-[#FAF7F2]"
          >
            {isFilmPlaying ? "Остановить фильм" : "Смотреть как фильм"}
          </button>
          <a
            href="#salons"
            onClick={() => setMobileOpen(false)}
            className="block text-center text-xs uppercase tracking-[0.2em] py-3 border border-[#1B1815]"
          >
            Частный визит
          </a>
        </div>
      )}
    </header>
  );
}
