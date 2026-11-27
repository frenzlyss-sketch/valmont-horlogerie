"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#caliber-3d", label: "Механика 3D" },
  { href: "#collection", label: "Коллекция" },
  { href: "#craftsmanship", label: "Ремесло" },
  { href: "#salons", label: "Салоны" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-500 text-[#161412] ${
        scrolled
          ? "bg-[#F6F1E7]/90 backdrop-blur-md border-b border-[#DDD4C2]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="flex flex-col leading-none focus:outline-none"
        >
          <span className="font-editorial text-xl sm:text-2xl tracking-[0.18em] font-medium whitespace-nowrap">
            VALMONT &amp; FILS
          </span>
          <span className="text-[10px] uppercase tracking-[0.28em] mt-1 text-[#665C50] whitespace-nowrap">
            Fleurier · Depuis 1894
          </span>
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-10"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.22em] py-1 text-[#5E5449] hover:text-[#161412] border-b border-transparent hover:border-[#C45C39] transition-all duration-300 whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#salons"
            className="inline-block text-xs uppercase tracking-[0.2em] px-6 py-3 bg-[#161412] text-[#F6F1E7] hover:bg-[#C45C39] transition-colors duration-400 whitespace-nowrap"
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
        <div className="md:hidden border-t border-[#DDD4C2] bg-[#F6F1E7] px-6 py-6 space-y-4 text-[#161412]">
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
          <a
            href="#salons"
            onClick={() => setMobileOpen(false)}
            className="block text-center text-xs uppercase tracking-[0.2em] py-3 bg-[#161412] text-[#F6F1E7]"
          >
            Частный визит
          </a>
        </div>
      )}
    </header>
  );
}
