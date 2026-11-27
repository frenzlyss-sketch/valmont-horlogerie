"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "#collection", label: "Коллекция" },
  { href: "#caliber-3d", label: "Калибр VF-09" },
  { href: "#craftsmanship", label: "Мастерство" },
  { href: "#salons", label: "Салоны" },
];

export default function Header() {
  const [darkZone, setDarkZone] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const target = document.getElementById("caliber-3d");
    let observer: IntersectionObserver | null = null;
    if (target) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setDarkZone(entry.isIntersecting);
        },
        { rootMargin: "-10% 0px -80% 0px", threshold: 0.01 }
      );
      observer.observe(target);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const surfaceClass = darkZone
    ? "bg-[#0D1520]/90 text-[#F6F8FB] border-[#1F2D42]"
    : scrolled
      ? "bg-[#F5F1EA]/92 text-[#0E1622] border-[#DDD5C7]"
      : "bg-[#F5F1EA]/80 text-[#0E1622] border-transparent";

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-700 ${surfaceClass}`}
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between gap-6">
        <a
          href="#top"
          className="flex flex-col leading-none group focus:outline-none"
        >
          <span className="font-editorial text-xl sm:text-2xl tracking-[0.18em] font-medium whitespace-nowrap">
            VALMONT &amp; FILS
          </span>
          <span
            className={`text-[10px] uppercase tracking-[0.28em] mt-1 transition-colors duration-500 whitespace-nowrap ${
              darkZone ? "text-[#8DAAD0]" : "text-[#4E5968]"
            }`}
          >
            Fleurier · Depuis 1894
          </span>
        </a>

        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-9"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.2em] py-1 border-b border-transparent transition-all duration-500 whitespace-nowrap ${
                darkZone
                  ? "text-[#C5D1E0] hover:text-[#FAF8F4] hover:border-[#7FA5D6]"
                  : "text-[#394554] hover:text-[#0E1622] hover:border-[#1F4778]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="#salons"
            className={`inline-block text-xs uppercase tracking-[0.18em] px-5 py-3 border transition-colors duration-500 whitespace-nowrap ${
              darkZone
                ? "border-[#7FA5D6] text-[#F6F8FB] hover:bg-[#1F4778]"
                : "border-[#0E1622] text-[#0E1622] hover:bg-[#0E1622] hover:text-[#FAF8F4]"
            }`}
          >
            Частный просмотр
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
        <div
          className={`md:hidden border-t px-6 py-6 space-y-4 ${
            darkZone
              ? "bg-[#0D1520] border-[#1F2D42] text-[#F6F8FB]"
              : "bg-[#F5F1EA] border-[#DDD5C7] text-[#0E1622]"
          }`}
        >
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
            className="block text-center text-xs uppercase tracking-[0.2em] py-3 border border-current mt-4"
          >
            Частный просмотр
          </a>
        </div>
      )}
    </header>
  );
}
