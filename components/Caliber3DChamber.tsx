"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Volume2, VolumeX, RotateCcw } from "lucide-react";
import { EscapementSoundEngine } from "@/lib/escapementAudio";
import { withBasePath } from "@/lib/assets";
import type { CaliberSceneState } from "@/lib/caliberScene";

type CaliberMode = "silhouette" | "exploded" | "tourbillon" | "caseback";

interface SceneChapter {
  id: CaliberMode;
  step: string;
  label: string;
  title: string;
  description: string;
  explode: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
  rotX: number;
  rotY: number;
  defaultSlow: number;
}

const SCENES: SceneChapter[] = [
  {
    id: "silhouette",
    step: "01",
    label: "Силуэт",
    title: "Платина 950 и полые стрелки Бреге",
    description:
      "В мягком утреннем свете ступенчатый безель из платины и розового золота обрамляет гильошированный циферблат. Стрелки совершают бесшумный круг, пока на шести часах дышит открытый турбийон.",
    explode: 0,
    camPos: [0.35, 0.2, 6.4],
    lookAt: [0, 0, 0],
    rotX: 0.14,
    rotY: -0.22,
    defaultSlow: 1,
  },
  {
    id: "exploded",
    step: "02",
    label: "Восемь слоев",
    title: "Анатомия живого механизма",
    description:
      "Стоит остановить время, и восемь независимых плоскостей калибра VF-09 расходятся в невесомости: от сапфирового купола и полых стрелок до двойного барабана, мостов Женевской волны и перлажа.",
    explode: 1,
    camPos: [5.05, 1.55, 7.05],
    lookAt: [0, -0.05, 0],
    rotX: 0.12,
    rotY: 0.24,
    defaultSlow: 0.65,
  },
  {
    id: "tourbillon",
    step: "03",
    label: "Спираль 0.18x",
    title: "Дыхание волоска при 28 800 пк/ч",
    description:
      "Пятикратное замедление обнажает самую хрупкую деталь часового искусства: золотая спираль Бреге расширяется и сжимается четыре раза в секунду внутри титановой каретки весом 0,29 грамма.",
    explode: 0.16,
    camPos: [-0.46, -0.8, 2.8],
    lookAt: [0, -0.74, 0.08],
    rotX: 0.04,
    rotY: 0.02,
    defaultSlow: 0.18,
  },
  {
    id: "caseback",
    step: "04",
    label: "Сердцебиение",
    title: "Открытый ротор 22К и женевские волны",
    description:
      "На обратной стороне сквозь сапфировое окно открывается сектор подзавода из 22-каратного розового золота, отполированные до зеркала фаски и рубины в золотых шатонах.",
    explode: 0.25,
    camPos: [-0.75, 0.4, -6.3],
    lookAt: [0, 0, -0.18],
    rotX: 0.12,
    rotY: 0.12,
    defaultSlow: 0.85,
  },
];

export default function Caliber3DChamber() {
  const scrollTrackRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [activeMode, setActiveMode] = useState<CaliberMode>("silhouette");
  const [explodeSlider, setExplodeSlider] = useState<number>(0);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [webglReady, setWebglReady] = useState<boolean>(false);
  const [manualLock, setManualLock] = useState<boolean>(false);

  const soundRef = useRef<EscapementSoundEngine | null>(null);
  const manualLockRef = useRef<boolean>(false);
  const stateRef = useRef<CaliberSceneState>({
    targetExplode: 0,
    currentExplode: 0,
    targetCamPos: [0.35, 0.2, 6.4],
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

  const applySceneConfig = (cfg: SceneChapter) => {
    setActiveMode(cfg.id);
    setExplodeSlider(cfg.explode);
    setSpeedMultiplier(cfg.defaultSlow);

    stateRef.current.targetExplode = cfg.explode;
    stateRef.current.targetCamPos = [...cfg.camPos];
    stateRef.current.targetLookAt = [...cfg.lookAt];
    stateRef.current.targetDragRotX = cfg.rotX;
    stateRef.current.targetDragRotY = cfg.rotY;
    stateRef.current.speedMultiplier = cfg.defaultSlow;
    soundRef.current?.setSpeed(cfg.defaultSlow);
  };

  const selectModeManual = (modeId: CaliberMode) => {
    const cfg = SCENES.find((m) => m.id === modeId) || SCENES[0];
    manualLockRef.current = true;
    setManualLock(true);
    applySceneConfig(cfg);
  };

  const handleExplodeChange = (val: number) => {
    manualLockRef.current = true;
    setManualLock(true);
    setExplodeSlider(val);
    stateRef.current.targetExplode = val;
  };

  const handleSpeedChange = (val: number) => {
    setSpeedMultiplier(val);
    stateRef.current.speedMultiplier = val;
    soundRef.current?.setSpeed(val);
  };

  const toggleSound = () => {
    if (!soundRef.current) {
      soundRef.current = new EscapementSoundEngine();
    }
    if (soundEnabled) {
      soundRef.current.stop();
      setSoundEnabled(false);
    } else {
      soundRef.current.start(speedMultiplier);
      setSoundEnabled(true);
    }
  };

  const resetAutoSync = () => {
    manualLockRef.current = false;
    setManualLock(false);
    applySceneConfig(SCENES[0]);
  };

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
      soundRef.current?.dispose();
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const trackEl = scrollTrackRef.current;
      if (!trackEl || manualLockRef.current) return;

      const rect = trackEl.getBoundingClientRect();
      const totalScrollable = Math.max(1, rect.height - window.innerHeight);
      const raw = -rect.top / totalScrollable;
      const p = Math.min(1, Math.max(0, raw));

      let idx = 0;
      if (p >= 0.78) idx = 3;
      else if (p >= 0.54) idx = 2;
      else if (p >= 0.24) idx = 1;

      const cfg = SCENES[idx];
      if (cfg && cfg.id !== activeMode) {
        applySceneConfig(cfg);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [activeMode]);

  const currentCfg = SCENES.find((m) => m.id === activeMode) || SCENES[0];

  return (
    <section
      id="caliber-3d"
      ref={scrollTrackRef}
      className="relative bg-gradient-to-b from-[#ECE4D4] via-[#F3ECE0] to-[#F6F1E7] text-[#161412] lg:min-h-[260vh]"
    >
      {/* Full-Bleed Borderless Sticky 3D Stage */}
      <div className="lg:sticky lg:top-20 min-h-[calc(100vh-5rem)] flex flex-col justify-between py-10 lg:py-12 overflow-hidden relative">
        {/* Drifting Ambient Background Typography */}
        <motion.div
          aria-hidden="true"
          style={{ x: bgWordX }}
          className="pointer-events-none select-none absolute top-1/2 -translate-y-1/2 left-0 font-editorial text-[9rem] sm:text-[14rem] lg:text-[21rem] leading-none text-[#E5DCCB] whitespace-nowrap z-0"
        >
          CALIBRE VF-09
        </motion.div>

        <div className="relative z-10 max-w-[1480px] w-full mx-auto px-6 sm:px-10 lg:px-16 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left Floating Narrative Stage (Crossfades smoothly without boxed tables) */}
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            {/* Minimal Chapter Index Strip */}
            <div className="flex items-center gap-6">
              {SCENES.map((s) => {
                const active = s.id === activeMode;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => selectModeManual(s.id)}
                    className={`pb-2 text-xs uppercase tracking-[0.2em] transition-all duration-300 border-b-2 cursor-pointer ${
                      active
                        ? "border-[#C45C39] text-[#161412] font-semibold"
                        : "border-transparent text-[#6E6457] hover:text-[#161412]"
                    }`}
                  >
                    {s.step} · {s.label}
                  </button>
                );
              })}
            </div>

            {/* Single Focused Crossfading Chapter Story */}
            <div className="min-h-[210px] sm:min-h-[230px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCfg.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.03] font-normal text-[#161412]">
                    {currentCfg.title}
                  </h2>
                  <p className="text-base sm:text-lg leading-[1.75] text-[#574E44] max-w-lg font-light">
                    {currentCfg.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Minimalist Hairline Controls */}
            <div className="pt-4 border-t border-[#DCD3C2] space-y-5 max-w-md">
              <div>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#665C50] mb-2">
                  <span>Раскрытие механизма</span>
                  <span className="tabular-nums text-[#161412] font-medium">
                    {Math.round(explodeSlider * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeSlider}
                  aria-label="Раскрытие механизма"
                  onChange={(e) =>
                    handleExplodeChange(parseFloat(e.target.value))
                  }
                  className="w-full h-[2px] bg-[#D6CCB9] appearance-none cursor-pointer accent-[#C45C39]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    handleSpeedChange(speedMultiplier < 0.5 ? 1.0 : 0.18)
                  }
                  className={`px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    speedMultiplier < 0.5
                      ? "border-[#C45C39] bg-[#C45C39] text-[#FAF7F2]"
                      : "border-[#CFC5B3] text-[#161412] hover:border-[#C45C39]"
                  }`}
                >
                  {speedMultiplier < 0.5 ? "Замедление 0.18x" : "Замедлить 0.18x"}
                </button>

                <button
                  type="button"
                  onClick={toggleSound}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.18em] border transition-colors cursor-pointer ${
                    soundEnabled
                      ? "border-[#161412] bg-[#161412] text-[#FAF7F2]"
                      : "border-[#CFC5B3] text-[#161412] hover:border-[#161412]"
                  }`}
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-[#665C50]" />
                  )}
                  {soundEnabled ? "4 Гц вкл" : "Тиканье"}
                </button>

                {manualLock && (
                  <button
                    type="button"
                    onClick={resetAutoSync}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-[#665C50] hover:text-[#161412] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Сброс
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Open-Air Floating 3D Sculpture (Zero Frame Borders!) */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div
              data-cursor="Тяните 360°"
              className="relative h-[420px] sm:h-[520px] lg:h-[640px] w-full"
            >
              <Image
                src={withBasePath("/images/macro-tourbillon.webp")}
                alt="Загрузка трехмерного калибра VF-09"
                width={1280}
                height={853}
                className={`absolute inset-0 w-full h-full object-contain opacity-25 transition-opacity duration-700 pointer-events-none ${
                  webglReady ? "!opacity-0" : ""
                }`}
              />
              <div
                ref={mountRef}
                className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
                aria-label="Интерактивные 3D-часы Valmont & Fils"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
