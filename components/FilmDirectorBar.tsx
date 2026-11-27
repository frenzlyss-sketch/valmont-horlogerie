"use client";

import React, { useEffect, useState } from "react";
import { Play, Pause } from "lucide-react";

const CHAPTERS = [
  { id: "top", numeral: "I", label: "Увертюра" },
  { id: "caliber-3d", numeral: "II", label: "3D Фильм калибра" },
  { id: "collection", numeral: "III", label: "Монография" },
  { id: "craftsmanship", numeral: "IV", label: "Ателье" },
  { id: "salons", numeral: "V", label: "Визит" },
];

interface FilmDirectorBarProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export default function FilmDirectorBar({
  isPlaying,
  onTogglePlay,
}: FilmDirectorBarProps) {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      setShowBar(y > 220);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct =
        docHeight > 0
          ? Math.min(100, Math.max(0, (y / docHeight) * 100))
          : 0;
      setProgress(pct);

      const mid = y + window.innerHeight * 0.42;
      let current = 0;
      CHAPTERS.forEach((ch, idx) => {
        const el = document.getElementById(ch.id);
        if (el && el.offsetTop <= mid) {
          current = idx;
        }
      });
      setActiveIndex(current);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  if (!showBar && !isPlaying) return null;

  const currentChapter = CHAPTERS[activeIndex] || CHAPTERS[0];

  return (
    <aside
      aria-label="Режиссерская панель фильма"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border border-[#DCD3C2] shadow-[0_12px_36px_rgba(27,24,21,0.08)] text-[#1B1815] max-w-[calc(100vw-1.5rem)]"
    >
      {/* Top hairline progress track */}
      <div className="h-[2px] w-full bg-[#EFE9DE]">
        <div
          className="h-full bg-[#B45E3B] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="px-3.5 py-2.5 flex items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onTogglePlay}
          className={`inline-flex items-center gap-2 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
            isPlaying
              ? "bg-[#B45E3B] text-[#FAF7F2]"
              : "bg-[#1B1815] text-[#FAF7F2] hover:bg-[#B45E3B]"
          }`}
        >
          {isPlaying ? (
            <Pause className="w-3 h-3" />
          ) : (
            <Play className="w-3 h-3" />
          )}
          {isPlaying ? "Пауза" : "Смотреть фильм"}
        </button>

        <div className="hidden sm:flex items-center gap-1 border-l border-[#E6DDD0] pl-3">
          {CHAPTERS.map((ch, idx) => {
            const active = idx === activeIndex;
            return (
              <a
                key={ch.id}
                href={`#${ch.id}`}
                title={ch.label}
                className={`px-2 py-1 text-[11px] tracking-[0.14em] transition-colors ${
                  active
                    ? "text-[#B45E3B] font-semibold border-b border-[#B45E3B]"
                    : "text-[#5E564C] hover:text-[#1B1815]"
                }`}
              >
                {ch.numeral}
              </a>
            );
          })}
        </div>

        <div className="text-[11px] text-[#5E564C] tabular-nums whitespace-nowrap border-l border-[#E6DDD0] pl-3">
          <span className="text-[#1B1815] font-medium">
            Акт {currentChapter.numeral}
          </span>
          <span className="hidden md:inline"> · {currentChapter.label}</span>
        </div>
      </div>
    </aside>
  );
}
