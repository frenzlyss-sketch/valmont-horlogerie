"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Volume2, VolumeX, RotateCcw, Layers, Eye, Gauge } from "lucide-react";
import { EscapementSoundEngine } from "@/lib/escapementAudio";
import { withBasePath } from "@/lib/assets";
import type { CaliberSceneState } from "@/lib/caliberScene";

type CaliberMode = "silhouette" | "exploded" | "tourbillon";

interface ModeConfig {
  id: CaliberMode;
  step: string;
  label: string;
  title: string;
  description: string;
  explode: number;
  camPos: [number, number, number];
  lookAt: [number, number, number];
  defaultSlow: number;
}

const MODES: ModeConfig[] = [
  {
    id: "silhouette",
    step: "01",
    label: "Силуэт корпуса",
    title: "Платина 950 и сапфировый купол",
    description:
      "Ступенчатый безель из платины 950 обрамляет серебряный гильошированный циферблат с воронеными стрелками Бреге. Потяните сцену мышью, чтобы оценить профиль ушек корпуса.",
    explode: 0,
    camPos: [0.35, 0.25, 6.8],
    lookAt: [0, 0, 0],
    defaultSlow: 1,
  },
  {
    id: "exploded",
    step: "02",
    label: "Взрыв-схема",
    title: "Шесть уровней калибра VF-09",
    description:
      "В замедленной деконструкции сапфировое стекло, циферблат, мост парящего турбийона, колесная передача, трехчетвертная платина из нейзильбера и открытый ротор расходятся вдоль центральной оси.",
    explode: 1,
    camPos: [4.9, 1.55, 6.9],
    lookAt: [0, -0.05, 0],
    defaultSlow: 0.65,
  },
  {
    id: "tourbillon",
    step: "03",
    label: "Парящий турбийон",
    title: "Каретка 0,29 г и баланс 4 Гц",
    description:
      "Режим 0.2x замедляет время в пять раз, позволяя проследить за колебаниями балансового колеса с частотой 28 800 полуколебаний в час и плавным оборотом титановой каретки.",
    explode: 0.18,
    camPos: [-0.65, -0.95, 3.15],
    lookAt: [0, -0.74, 0.12],
    defaultSlow: 0.2,
  },
];

export default function Caliber3DChamber() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);

  const [activeMode, setActiveMode] = useState<CaliberMode>("silhouette");
  const [explodeSlider, setExplodeSlider] = useState<number>(0);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const [webglReady, setWebglReady] = useState<boolean>(false);

  const soundRef = useRef<EscapementSoundEngine | null>(null);
  const stateRef = useRef<CaliberSceneState>({
    targetExplode: 0,
    currentExplode: 0,
    targetCamPos: [0.35, 0.25, 6.8],
    targetLookAt: [0, 0, 0],
    dragRotX: 0.14,
    dragRotY: -0.22,
    targetDragRotX: 0.14,
    targetDragRotY: -0.22,
    speedMultiplier: 1,
    isVisible: false,
  });

  const selectMode = (modeId: CaliberMode) => {
    const cfg = MODES.find((m) => m.id === modeId) || MODES[0];
    setActiveMode(cfg.id);
    setExplodeSlider(cfg.explode);
    setSpeedMultiplier(cfg.defaultSlow);

    stateRef.current.targetExplode = cfg.explode;
    stateRef.current.targetCamPos = [...cfg.camPos];
    stateRef.current.targetLookAt = [...cfg.lookAt];
    stateRef.current.speedMultiplier = cfg.defaultSlow;
    if (cfg.id === "silhouette") {
      stateRef.current.targetDragRotX = 0.14;
      stateRef.current.targetDragRotY = -0.22;
    } else if (cfg.id === "exploded") {
      stateRef.current.targetDragRotX = 0.12;
      stateRef.current.targetDragRotY = 0.18;
    } else {
      stateRef.current.targetDragRotX = 0.05;
      stateRef.current.targetDragRotY = 0.02;
    }
    soundRef.current?.setSpeed(cfg.defaultSlow);
  };

  const handleExplodeChange = (val: number) => {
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

  const resetCamera = () => {
    selectMode("silhouette");
  };

  useEffect(() => {
    const container = mountRef.current;
    const sectionEl = sectionRef.current;
    if (!container || !sectionEl) return;

    let mounted = false;
    let disposeScene: (() => void) | null = null;
    let cancelled = false;

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        stateRef.current.isVisible = entry.isIntersecting;
        if (entry.isIntersecting && !mounted) {
          mounted = true;
          import("@/lib/caliberScene").then(({ mountCaliberScene }) => {
            if (cancelled) return;
            mountCaliberScene(container, stateRef, () => {
              if (!cancelled) setWebglReady(true);
            }).then((cleanup) => {
              if (cancelled) {
                cleanup();
              } else {
                disposeScene = cleanup;
              }
            });
          });
        }
      },
      { rootMargin: "450px 0px", threshold: 0.01 }
    );

    visibilityObserver.observe(sectionEl);

    return () => {
      cancelled = true;
      visibilityObserver.disconnect();
      disposeScene?.();
      soundRef.current?.dispose();
    };
  }, []);

  const currentCfg = MODES.find((m) => m.id === activeMode) || MODES[0];

  return (
    <section
      id="caliber-3d"
      ref={sectionRef}
      data-header-theme="dark"
      className="relative bg-[#0D1520] text-[#E9EDF3] py-24 lg:py-32 border-t border-b border-[#1E2B3E] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#223146]">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8DAAD0] mb-4">
              Интерактивная 3D-архитектура
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] font-normal tracking-tight text-[#F6F8FB]">
              Калибр VF-09 в замедленном времени
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#A5B4C8]">
            <div>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6D819C]">
                Деталей
              </span>
              <span className="tabular-nums text-lg text-[#F6F8FB]">314</span>
            </div>
            <div className="w-px h-8 bg-[#223146]" />
            <div>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6D819C]">
                Частота
              </span>
              <span className="tabular-nums text-lg text-[#F6F8FB]">
                28 800 пк/ч
              </span>
            </div>
            <div className="w-px h-8 bg-[#223146]" />
            <div>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6D819C]">
                Запас хода
              </span>
              <span className="tabular-nums text-lg text-[#F6F8FB]">
                72 часа
              </span>
            </div>
            <div className="w-px h-8 bg-[#223146]" />
            <div>
              <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6D819C]">
                Рубинов
              </span>
              <span className="tabular-nums text-lg text-[#F6F8FB]">38</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 items-center">
          <div className="lg:col-span-5 space-y-8 order-2 lg:order-1">
            <div className="space-y-3">
              {MODES.map((m) => {
                const isActive = m.id === activeMode;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => selectMode(m.id)}
                    className={`w-full text-left py-4 px-5 transition-colors duration-500 border-l-2 ${
                      isActive
                        ? "border-[#7FA5D6] bg-[#131F30]"
                        : "border-[#223146] hover:border-[#49658B] bg-transparent"
                    }`}
                  >
                    <div className="flex items-baseline justify-between mb-1">
                      <span className="text-xs uppercase tracking-[0.2em] text-[#7FA5D6] tabular-nums">
                        {m.step} · {m.label}
                      </span>
                    </div>
                    <h3 className="font-editorial text-2xl text-[#F6F8FB]">
                      {m.title}
                    </h3>
                    {isActive && (
                      <p className="mt-2 text-sm leading-relaxed text-[#B2C0D2]">
                        {m.description}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-6 border-t border-[#223146] space-y-6">
              <div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#97ABC5] mb-3">
                  <span className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-[#7FA5D6]" />
                    Разнесение слоев калибра
                  </span>
                  <span className="tabular-nums text-[#F6F8FB]">
                    {Math.round(explodeSlider * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={explodeSlider}
                  aria-label="Разнесение слоев калибра"
                  onChange={(e) => handleExplodeChange(parseFloat(e.target.value))}
                  className="w-full h-[2px] bg-[#25364E] appearance-none cursor-pointer accent-[#7FA5D6]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#97ABC5] mb-3">
                  <span className="flex items-center gap-2">
                    <Gauge className="w-3.5 h-3.5 text-[#7FA5D6]" />
                    Ход времени (Слоумошн)
                  </span>
                  <span className="tabular-nums text-[#F6F8FB]">
                    {speedMultiplier.toFixed(2)}x
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: 0.2, text: "0.2x Макро" },
                    { val: 0.65, text: "0.65x Плавно" },
                    { val: 1.0, text: "1.0x 4 Гц" },
                  ].map((opt) => (
                    <button
                      key={opt.text}
                      type="button"
                      onClick={() => handleSpeedChange(opt.val)}
                      className={`py-2.5 px-3 text-xs tracking-wide border transition-colors duration-300 ${
                        Math.abs(speedMultiplier - opt.val) < 0.05
                          ? "border-[#7FA5D6] bg-[#1A2A40] text-[#FAF8F4]"
                          : "border-[#25364E] text-[#8EA2BC] hover:border-[#49658B]"
                      }`}
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 text-xs uppercase tracking-[0.16em] border border-[#2C3F59] text-[#D7E0EC] hover:border-[#7FA5D6] transition-colors"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5 text-[#7FA5D6]" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-[#7F92AB]" />
                  )}
                  {soundEnabled ? "Звук спуска включен" : "Акустика спуска"}
                </button>

                <button
                  type="button"
                  onClick={resetCamera}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.16em] border border-[#2C3F59] text-[#97ABC5] hover:border-[#7FA5D6] hover:text-[#F6F8FB] transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Сброс ракурса
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="flex flex-col w-full bg-[#091019] border border-[#1E2C40]">
              <div className="relative aspect-[4/3] lg:aspect-[5/4] min-h-[340px] sm:min-h-[440px] w-full overflow-hidden">
                {/* Subtle poster backdrop before WebGL mounts */}
                <Image
                  src={withBasePath("/images/macro-tourbillon.webp")}
                  alt="Предпросмотр калибра с турбийоном"
                  width={1280}
                  height={853}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 pointer-events-none ${
                    webglReady ? "opacity-0" : "opacity-25"
                  }`}
                />

                <div
                  ref={mountRef}
                  className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
                  aria-label="Интерактивная 3D-модель часов и калибра VF-09"
                />
              </div>

              <div className="flex items-center justify-between px-5 py-3 bg-[#0B121C] border-t border-[#1C2A3D] text-xs text-[#889BB3]">
                <span className="flex items-center gap-2">
                  <Eye className="w-3.5 h-3.5 text-[#7FA5D6]" />
                  Потяните для вращения на 360°
                </span>
                <span className="tabular-nums text-[#B8C6D9]">
                  {currentCfg.step} · {currentCfg.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
