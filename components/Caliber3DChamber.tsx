"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { withBasePath } from "@/lib/assets";
import type { CaliberSceneState } from "@/lib/caliberScene";
import type { Lang } from "@/data/watches";

interface NarrativeChapter {
  id: string;
  roman: string;
  eyebrow: string;
  title: string;
  body: string;
  highlightLabel: string;
  highlightValue: string;
  explode: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
  rotX: number;
  rotY: number;
  slowSpeed: number;
}

const CHAPTERS_BY_LANG: Record<Lang, NarrativeChapter[]> = {
  ru: [
    {
      id: "silhouette",
      roman: "I",
      eyebrow: "Свет и пропорции",
      title: "Платина 950 и полые стрелки Бреге",
      body: "В чистом дневном свете двухступенчатый безель из платины и теплой бронзы обрамляет серебристый гильошированный циферблат. Стрелки скользят без рывка, пока на шести часах парит открытая каретка.",
      highlightLabel: "Толщина профиля",
      highlightValue: "9,4 мм",
      explode: 0,
      camPos: [0.35, 0.15, 7.25],
      lookAt: [0, 0, 0],
      rotX: 0.14,
      rotY: -0.22,
      slowSpeed: 1,
    },
    {
      id: "exploded",
      roman: "II",
      eyebrow: "Внутренняя архитектура",
      title: "Восемь плоскостей в равновесии",
      body: "При движении взгляда механизм раскрывается в воздухе: сапфировый купол, полые стрелки, гильошированное полотно, титановый турбийон, двойной заводной барабан, мосты Женевской волны и перлаж.",
      highlightLabel: "Ручная сборка",
      highlightValue: "314 деталей",
      explode: 1,
      camPos: [5.35, 1.65, 7.45],
      lookAt: [0, -0.05, 0],
      rotX: 0.12,
      rotY: 0.24,
      slowSpeed: 0.65,
    },
    {
      id: "tourbillon",
      roman: "III",
      eyebrow: "Замедленное сердцебиение",
      title: "Дыхание спирали Бреге",
      body: "В оптическом приближении время замедляется, открывая пульс механизма: золотой волосок сжимается и раскрывается четыре раза в секунду внутри невесомой каретки массой 0,29 грамма.",
      highlightLabel: "Частота баланса",
      highlightValue: "28 800 пк/ч",
      explode: 0.16,
      camPos: [-0.46, -0.8, 2.85],
      lookAt: [0, -0.74, 0.08],
      rotX: 0.04,
      rotY: 0.02,
      slowSpeed: 0.18,
    },
    {
      id: "caseback",
      roman: "IV",
      eyebrow: "Скрытое совершенство",
      title: "Открытый ротор из золота 22К",
      body: "Обратная сторона корпуса хранит тот же покой и строгость: периферийный ротор плавно скользит над женевскими полосами, рубинами в золотых шатонах и зерненым перлажем.",
      highlightLabel: "Автономный ход",
      highlightValue: "72 часа",
      explode: 0.24,
      camPos: [-0.75, 0.35, -6.65],
      lookAt: [0, 0, -0.18],
      rotX: 0.12,
      rotY: 0.12,
      slowSpeed: 0.85,
    },
  ],
  en: [
    {
      id: "silhouette",
      roman: "I",
      eyebrow: "Light & Proportion",
      title: "Platinum 950 & Open-Tipped Breguet Hands",
      body: "In clear daylight, a stepped platinum and warm bronze bezel frames the silvered guilloche dial. Open-tipped hands sweep silently above a floating tourbillon carriage at six o'clock.",
      highlightLabel: "Case profile",
      highlightValue: "9.4 mm",
      explode: 0,
      camPos: [0.35, 0.15, 7.25],
      lookAt: [0, 0, 0],
      rotX: 0.14,
      rotY: -0.22,
      slowSpeed: 1,
    },
    {
      id: "exploded",
      roman: "II",
      eyebrow: "Internal Architecture",
      title: "Eight Layers Suspended in Balance",
      body: "As you scroll, the calibre opens in mid-air: sapphire dome, blued hands, hand-turned dial, titanium tourbillon cage, twin mainspring barrels, Geneva stripes, and circular perlage.",
      highlightLabel: "Hand-assembled",
      highlightValue: "314 parts",
      explode: 1,
      camPos: [5.35, 1.65, 7.45],
      lookAt: [0, -0.05, 0],
      rotX: 0.12,
      rotY: 0.24,
      slowSpeed: 0.65,
    },
    {
      id: "tourbillon",
      roman: "III",
      eyebrow: "Slow-Motion Heartbeat",
      title: "Breathing of the Breguet Overcoil",
      body: "Under macro magnification time decelerates to reveal the mechanical pulse: the hairspring expands and contracts four times per second inside a 0.29-gram titanium cage.",
      highlightLabel: "Balance frequency",
      highlightValue: "28,800 vph",
      explode: 0.16,
      camPos: [-0.46, -0.8, 2.85],
      lookAt: [0, -0.74, 0.08],
      rotX: 0.04,
      rotY: 0.02,
      slowSpeed: 0.18,
    },
    {
      id: "caseback",
      roman: "IV",
      eyebrow: "Hidden Discipline",
      title: "22K Gold Peripheral Rotor",
      body: "The exhibition caseback carries the same quiet poise: a peripheral oscillating weight glides cleanly across Cotes de Geneve bridges, ruby bearings, and solid gold chatons.",
      highlightLabel: "Power reserve",
      highlightValue: "72 hours",
      explode: 0.24,
      camPos: [-0.75, 0.35, -6.65],
      lookAt: [0, 0, -0.18],
      rotX: 0.12,
      rotY: 0.12,
      slowSpeed: 0.85,
    },
  ],
};

export default function Caliber3DChamber({ lang }: { lang: Lang }) {
  const chapters = CHAPTERS_BY_LANG[lang];
  const scrollTrackRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [chapterIdx, setChapterIdx] = useState<number>(0);
  const [webglReady, setWebglReady] = useState<boolean>(false);

  const stateRef = useRef<CaliberSceneState>({
    targetExplode: 0,
    currentExplode: 0,
    targetCamPos: [0.35, 0.15, 7.25],
    targetLookAt: [0, 0, 0],
    dragRotX: 0.14,
    dragRotY: -0.22,
    targetDragRotX: 0.14,
    targetDragRotY: -0.22,
    speedMultiplier: 1,
    isVisible: false,
  });

  const { scrollYProgress } = useScroll({
    target: scrollTrackRef,
    offset: ["start end", "end start"],
  });
  const bgWordX = useTransform(scrollYProgress, [0, 1], ["8%", "-14%"]);

  useEffect(() => {
    const container = mountRef.current;
    const trackEl = scrollTrackRef.current;
    if (!container || !trackEl) return;

    let mounted = false;
    let disposeScene: (() => void) | null = null;
    let cancelled = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        stateRef.current.isVisible = entry.isIntersecting;
        if (entry.isIntersecting && !mounted) {
          mounted = true;
          import("@/lib/caliberScene").then(({ mountCaliberScene }) => {
            if (cancelled) return;
            mountCaliberScene(container, stateRef, () => {
              if (!cancelled) setWebglReady(true);
            }).then((cleanup) => {
              if (cancelled) cleanup();
              else disposeScene = cleanup;
            });
          });
        }
      },
      { rootMargin: "450px 0px", threshold: 0.01 }
    );

    observer.observe(trackEl);

    return () => {
      cancelled = true;
      observer.disconnect();
      disposeScene?.();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const trackEl = scrollTrackRef.current;
      if (!trackEl) return;

      const rect = trackEl.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      const p = Math.min(1, Math.max(0, raw));

      let nextIdx = 0;
      if (p >= 0.78) nextIdx = 3;
      else if (p >= 0.54) nextIdx = 2;
      else if (p >= 0.24) nextIdx = 1;

      setChapterIdx((prev) => {
        if (prev === nextIdx) return prev;
        const cfg = chapters[nextIdx];
        stateRef.current.targetExplode = cfg.explode;
        stateRef.current.targetCamPos = [...cfg.camPos];
        stateRef.current.targetLookAt = [...cfg.lookAt];
        stateRef.current.targetDragRotX = cfg.rotX;
        stateRef.current.targetDragRotY = cfg.rotY;
        stateRef.current.speedMultiplier = cfg.slowSpeed;
        return nextIdx;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [chapters]);

  const current = chapters[chapterIdx] || chapters[0];

  return (
    <section
      id="caliber-3d"
      ref={scrollTrackRef}
      className="relative bg-gradient-to-b from-[#ECE4D4] via-[#F3ECE0] to-[#F6F1E7] text-[#11100E] lg:min-h-[270vh]"
    >
      <div className="lg:sticky lg:top-20 min-h-[calc(100vh-5rem)] flex flex-col justify-center py-12 lg:py-16 overflow-hidden relative">
        {/* Drifting Ambient Background Typography */}
        <motion.div
          aria-hidden="true"
          style={{ x: bgWordX }}
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 font-editorial text-[9rem] sm:text-[14rem] lg:text-[21rem] leading-none text-[#E4DBCA] whitespace-nowrap z-0"
        >
          CALIBRE VF-09
        </motion.div>

        <div className="relative z-10 max-w-[1480px] w-full mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Pure Editorial Storytelling Column (Zero settings, zero sliders, zero buttons) */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex gap-6 sm:gap-8 items-start">
            {/* Subtle Architectural Vertical Story Progress Line */}
            <div
              aria-hidden="true"
              className="hidden sm:flex flex-col items-center gap-3 pt-2 shrink-0"
            >
              {chapters.map((ch, idx) => (
                <div key={ch.id} className="flex flex-col items-center gap-2">
                  <span
                    className={`font-editorial text-sm transition-colors duration-500 ${
                      idx === chapterIdx
                        ? "text-[#C45C39] font-semibold"
                        : "text-[#A79B88]"
                    }`}
                  >
                    {ch.roman}
                  </span>
                  {idx < chapters.length - 1 && (
                    <span
                      className={`w-px h-8 transition-colors duration-500 ${
                        idx < chapterIdx ? "bg-[#11100E]" : "bg-[#D4CBB8]"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Crossfading Editorial Essay */}
            <div className="min-h-[260px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  <p className="text-xs uppercase tracking-[0.26em] text-[#C45C39] font-medium">
                    {current.roman} · {current.eyebrow}
                  </p>

                  <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.02] font-normal text-[#11100E]">
                    {current.title}
                  </h2>

                  <p className="text-base sm:text-lg leading-[1.78] text-[#574E44] max-w-lg font-light">
                    {current.body}
                  </p>

                  <div className="pt-4 border-t border-[#D6CCB9] inline-flex items-baseline gap-4">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#6B6155]">
                      {current.highlightLabel}
                    </span>
                    <span className="font-editorial text-2xl sm:text-3xl text-[#11100E] tabular-nums">
                      {current.highlightValue}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Open-Air Floating 3D Sculpture */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center">
            <div className="relative h-[420px] sm:h-[520px] lg:h-[640px] w-full">
              <Image
                src={withBasePath("/images/macro-tourbillon.webp")}
                alt={
                  lang === "en"
                    ? "Loading interactive 3D Calibre VF-09"
                    : "Загрузка трехмерного калибра VF-09"
                }
                width={1280}
                height={853}
                className={`absolute inset-0 w-full h-full object-contain opacity-25 transition-opacity duration-700 pointer-events-none ${
                  webglReady ? "!opacity-0" : ""
                }`}
              />
              <div
                ref={mountRef}
                className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
                aria-label={
                  lang === "en"
                    ? "Interactive 3D Valmont & Fils timepiece"
                    : "Интерактивные 3D-часы Valmont & Fils"
                }
              />
            </div>

            <p className="text-[11px] uppercase tracking-[0.24em] text-[#6E6457] mt-2">
              {lang === "en"
                ? "Scroll through the chapters or drag to rotate the timepiece freely"
                : "Прокручивайте историю или поверните часы свободным движением"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
