"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Volume2, VolumeX, RotateCcw, Layers, Eye, Gauge } from "lucide-react";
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
    label: "Силуэт платины и розы",
    title: "Безель, стрелки Бреге и запас хода",
    description:
      "Двухступенчатый безель из платины 950 и розового золота 5N открывает серебристый гильошированный циферблат с полыми стрелками Бреге и сектором запаса хода на 72 часа.",
    explode: 0,
    camPos: [0.35, 0.25, 6.7],
    lookAt: [0, 0, 0],
    rotX: 0.14,
    rotY: -0.2,
    defaultSlow: 1,
  },
  {
    id: "exploded",
    step: "02",
    label: "Восемь слоев калибра",
    title: "Деконструкция механизма VF-09",
    description:
      "Купол сапфира, полые стрелки, гильоше-циферблат с окном на 6 часах, парящий турбийон, двойной заводной барабан, мосты Côtes de Genève, платина перлаж и корпус расходятся в пространстве.",
    explode: 1,
    camPos: [5.15, 1.6, 7.1],
    lookAt: [0, -0.05, 0],
    rotX: 0.12,
    rotY: 0.22,
    defaultSlow: 0.65,
  },
  {
    id: "tourbillon",
    step: "03",
    label: "Турбийон 0.18x",
    title: "Дышащая спираль Бреге и баланс",
    description:
      "В пятикратном замедлении 0.18x видны расширение и сжатие спирального волоска, десять регулировочных винтов баланса, анкерное колесо и рубиновый камень в золотом шатоне.",
    explode: 0.16,
    camPos: [-0.48, -0.82, 2.85],
    lookAt: [0, -0.74, 0.08],
    rotX: 0.04,
    rotY: 0.02,
    defaultSlow: 0.18,
  },
  {
    id: "caseback",
    step: "04",
    label: "Оборот и ротор 22К",
    title: "Сапфировая крышка и перлаж",
    description:
      "Камера обходит корпус с тыльной стороны: открытый сектор ротора из розового золота 22К вращается над женевскими волнами, винтами бронзового воронения и зерненым перлажем.",
    explode: 0.28,
    camPos: [-0.8, 0.45, -6.5],
    lookAt: [0, 0, -0.2],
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
    targetCamPos: [0.35, 0.25, 6.7],
    targetLookAt: [0, 0, 0],
    dragRotX: 0.14,
    dragRotY: -0.2,
    targetDragRotX: 0.14,
    targetDragRotY: -0.2,
    speedMultiplier: 1,
    isVisible: false,
  });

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

  // Mount Three.js WebGL Daylight Scene via IntersectionObserver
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

  // Scroll-driven film choreography across the 260vh pinned chamber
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
      className="relative bg-[#F1ECE2] text-[#1B1815] border-t border-b border-[#DCD3C2] lg:min-h-[250vh]"
    >
      {/* Pinned Daylight Film Stage on Desktop */}
      <div className="lg:sticky lg:top-20 py-14 lg:py-16">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          {/* Header Strip */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DCD3C2]">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.24em] text-[#B45E3B] mb-2 font-medium">
                Акт II · Непрерывный 3D-фильм калибра
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl leading-[1.06] font-normal text-[#1B1815]">
                Анатомия механизма VF-09
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#5E564C]">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#786F63]">
                  Уровней
                </span>
                <span className="tabular-nums text-lg text-[#1B1815]">
                  8 слоев
                </span>
              </div>
              <div className="w-px h-7 bg-[#D6CCB9]" />
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#786F63]">
                  Частота
                </span>
                <span className="tabular-nums text-lg text-[#1B1815]">
                  28 800 пк/ч
                </span>
              </div>
              <div className="w-px h-7 bg-[#D6CCB9]" />
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#786F63]">
                  Деталей
                </span>
                <span className="tabular-nums text-lg text-[#1B1815]">314</span>
              </div>
              <div className="w-px h-7 bg-[#D6CCB9]" />
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#786F63]">
                  Камней
                </span>
                <span className="tabular-nums text-lg text-[#1B1815]">38</span>
              </div>
            </div>
          </div>

          {/* 3D Cinema Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 items-center">
            {/* Left Film Scene Script & Tactile Controls */}
            <div className="lg:col-span-5 space-y-5 order-2 lg:order-1">
              <div className="space-y-2">
                {SCENES.map((m) => {
                  const isActive = m.id === activeMode;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => selectModeManual(m.id)}
                      className={`w-full text-left py-3.5 px-4 transition-colors duration-500 border-l-2 cursor-pointer ${
                        isActive
                          ? "border-[#B45E3B] bg-[#FFFDF9]"
                          : "border-[#DCD3C2] hover:border-[#A8844C] bg-transparent"
                      }`}
                    >
                      <span className="text-[11px] uppercase tracking-[0.2em] text-[#B45E3B] tabular-nums block mb-0.5">
                        Сцена {m.step} · {m.label}
                      </span>
                      <h3 className="font-editorial text-xl sm:text-2xl text-[#1B1815]">
                        {m.title}
                      </h3>
                      {isActive && (
                        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5E564C]">
                          {m.description}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#DCD3C2] space-y-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#5E564C] mb-2">
                    <span className="flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-[#B45E3B]" />
                      Глубина деконструкции
                    </span>
                    <span className="tabular-nums text-[#1B1815] font-medium">
                      {Math.round(explodeSlider * 100)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={explodeSlider}
                    aria-label="Глубина деконструкции"
                    onChange={(e) =>
                      handleExplodeChange(parseFloat(e.target.value))
                    }
                    className="w-full h-[2px] bg-[#D6CCB9] appearance-none cursor-pointer accent-[#B45E3B]"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#5E564C] mb-2">
                    <span className="flex items-center gap-2">
                      <Gauge className="w-3.5 h-3.5 text-[#B45E3B]" />
                      Темп механизма (Слоумошн)
                    </span>
                    <span className="tabular-nums text-[#1B1815] font-medium">
                      {speedMultiplier.toFixed(2)}x
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { val: 0.18, text: "0.18x Макро" },
                      { val: 0.65, text: "0.65x Плавно" },
                      { val: 1.0, text: "1.0x 4 Гц" },
                    ].map((opt) => (
                      <button
                        key={opt.text}
                        type="button"
                        onClick={() => handleSpeedChange(opt.val)}
                        className={`py-2 px-3 text-xs tracking-wide border transition-colors duration-300 cursor-pointer ${
                          Math.abs(speedMultiplier - opt.val) < 0.05
                            ? "border-[#B45E3B] bg-[#FFFDF9] text-[#1B1815] font-medium"
                            : "border-[#DCD3C2] text-[#5E564C] hover:border-[#A8844C]"
                        }`}
                      >
                        {opt.text}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={toggleSound}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                      soundEnabled
                        ? "border-[#B45E3B] bg-[#B45E3B] text-[#FAF7F2]"
                        : "border-[#DCD3C2] bg-[#FFFDF9] text-[#1B1815] hover:border-[#B45E3B]"
                    }`}
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-3.5 h-3.5" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-[#5E564C]" />
                    )}
                    {soundEnabled ? "Звук 4 Гц включен" : "Акустика спуска"}
                  </button>

                  <button
                    type="button"
                    onClick={resetAutoSync}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] border border-[#DCD3C2] bg-[#FFFDF9] text-[#5E564C] hover:border-[#1B1815] hover:text-[#1B1815] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    {manualLock ? "Синхрон со скроллом" : "Сброс сцены"}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Bright Daylight 3D Studio Stage */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="flex flex-col w-full bg-[#FAF7F2] border border-[#DCD3C2]">
                <div
                  className="relative aspect-[4/3] lg:aspect-[5/4] min-h-[340px] sm:min-h-[450px] w-full overflow-hidden"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 44%, #FFFDF9 0%, #EFEAE0 72%, #E6DDD0 100%)",
                  }}
                >
                  <Image
                    src={withBasePath("/images/macro-tourbillon.webp")}
                    alt="Предпросмотр калибра с парящим турбийоном"
                    width={1280}
                    height={853}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 pointer-events-none ${
                      webglReady ? "opacity-0" : "opacity-25"
                    }`}
                  />

                  <div
                    ref={mountRef}
                    className="relative z-10 w-full h-full cursor-grab active:cursor-grabbing touch-none"
                    aria-label="Интерактивная 3D-модель часов Valmont & Fils VF-09"
                  />
                </div>

                <div className="flex items-center justify-between px-5 py-3 bg-[#FFFDF9] border-t border-[#DCD3C2] text-xs text-[#5E564C]">
                  <span className="flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5 text-[#B45E3B]" />
                    Вращайте мышью на 360° или прокручивайте фильм
                  </span>
                  <span className="tabular-nums text-[#1B1815] font-medium">
                    Сцена {currentCfg.step} · {currentCfg.label}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
