"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ZoomIn } from "lucide-react";
import { TIMEPIECES } from "@/data/watches";
import { withBasePath } from "@/lib/assets";

interface CollectionShowcaseProps {
  onSelectForViewing: (referenceName: string) => void;
}

export default function CollectionShowcase({
  onSelectForViewing,
}: CollectionShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(TIMEPIECES[0].id);
  const [side, setSide] = useState<"dial" | "caseback">("dial");
  const [loupe, setLoupe] = useState<{
    active: boolean;
    xPct: number;
    yPct: number;
    px: number;
    py: number;
  }>({ active: false, xPct: 50, yPct: 50, px: 0, py: 0 });

  const current = TIMEPIECES.find((t) => t.id === activeId) || TIMEPIECES[0];
  const activeImg = withBasePath(
    side === "dial" ? current.image : current.casebackImage
  );

  // Extract numeric diameter in mm for live proportional silhouette ring
  const numericDiameter = parseFloat(current.diameter) || 40;
  const scalePercent = ((numericDiameter - 36) / (44 - 36)) * 30 + 68;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const xPct = (px / rect.width) * 100;
    const yPct = (py / rect.height) * 100;
    setLoupe({ active: true, xPct, yPct, px, py });
  };

  return (
    <section
      id="collection"
      className="bg-[#FAF7F2] text-[#1B1815] py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Anthropic-Style Editorial Ledger Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#DCD3C2]">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#B45E3B] mb-3 font-medium">
              Акт III · Собрание мануфактуры
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.06] font-normal">
              Монография четырех калибров
            </h2>
          </div>

          <p className="text-sm text-[#5E564C] max-w-md leading-relaxed">
            Наведите курсор на фотографию часов, чтобы включить 2,2-кратную
            оптическую лупу часовщика, или переключитесь на прозрачную заднюю
            крышку.
          </p>
        </div>

        {/* Minimalist Reference Ledger Bar */}
        <div
          role="tablist"
          aria-label="Выбор модели коллекции"
          className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#DCD3C2]"
        >
          {TIMEPIECES.map((item, idx) => {
            const active = item.id === current.id;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setActiveId(item.id);
                  setSide("dial");
                }}
                className={`relative text-left py-5 px-4 sm:px-6 transition-colors duration-300 border-r last:border-r-0 border-[#E6DDD0] cursor-pointer ${
                  active
                    ? "bg-[#FFFDF9]"
                    : "bg-transparent hover:bg-[#F4EFE6]"
                }`}
              >
                <span className="block text-[11px] uppercase tracking-[0.2em] text-[#B45E3B] tabular-nums mb-1">
                  0{idx + 1} · {item.reference}
                </span>
                <span className="font-editorial text-xl sm:text-2xl text-[#1B1815] block leading-tight">
                  {item.name}
                </span>
                <span className="block text-xs text-[#5E564C] mt-1 tabular-nums">
                  {item.material} · {item.diameter}
                </span>
                {active && (
                  <motion.span
                    layoutId="monographActiveRule"
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B45E3B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Split Monograph Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 items-start">
          {/* Left Stage: Studio Image + Interactive 2.2x Optical Watchmaker Loupe */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E6DDD0] pb-3">
              <div className="flex items-center gap-6">
                <button
                  type="button"
                  onClick={() => setSide("dial")}
                  className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                    side === "dial"
                      ? "border-[#B45E3B] text-[#1B1815] font-medium"
                      : "border-transparent text-[#5E564C] hover:text-[#1B1815]"
                  }`}
                >
                  Циферблат
                </button>
                <button
                  type="button"
                  onClick={() => setSide("caseback")}
                  className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                    side === "caseback"
                      ? "border-[#B45E3B] text-[#1B1815] font-medium"
                      : "border-transparent text-[#5E564C] hover:text-[#1B1815]"
                  }`}
                >
                  Задняя крышка и механизм
                </button>
              </div>

              <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6B6155]">
                <ZoomIn className="w-3.5 h-3.5 text-[#B45E3B]" />
                Лупа 2.2x при наведении
              </span>
            </div>

            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() =>
                setLoupe((prev) => ({ ...prev, active: false }))
              }
              className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1ECE2] border border-[#DCD3C2] cursor-crosshair"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${current.id}-${side}`}
                  initial={{ opacity: 0.4, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full"
                >
                  <Image
                    src={activeImg}
                    alt={`${current.name} (${side === "dial" ? "циферблат" : "механизм"})`}
                    width={1200}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 56vw"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Optical Watchmaker Loupe Ring (appears strictly on pointer hover) */}
              {loupe.active && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute w-44 h-44 rounded-[50%] border-2 border-[#B45E3B] shadow-[0_14px_38px_rgba(27,24,21,0.22)]"
                  style={{
                    left: `${loupe.px - 88}px`,
                    top: `${loupe.py - 88}px`,
                    backgroundImage: `url(${activeImg})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "220% 220%",
                    backgroundPosition: `${loupe.xPct}% ${loupe.yPct}%`,
                  }}
                />
              )}
            </div>

            <p className="text-xs leading-relaxed text-[#5E564C]">
              {side === "dial"
                ? current.dialDescription
                : `${current.caliber}: ${current.components} деталей, ${current.jewels} рубиновых камней, частота баланса ${current.frequency}`}
            </p>
          </div>

          {/* Right Stage: Architectural Specification Dossier */}
          <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#DCD3C2] p-7 sm:p-10 space-y-7">
            <div className="flex items-start justify-between gap-4 border-b border-[#E8E0D1] pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#B45E3B] tabular-nums">
                  Ref. {current.reference} · {current.collection}
                </p>
                <h3 className="font-editorial text-3xl sm:text-4xl mt-1.5 text-[#1B1815]">
                  {current.name}
                </h3>
              </div>

              {/* Proportional Case Diameter Scale Indicator */}
              <div
                className="shrink-0 flex flex-col items-center"
                title={`Масштаб корпуса ${current.diameter}`}
              >
                <div className="w-14 h-14 flex items-center justify-center border border-[#E6DDD0] bg-[#FAF7F2]">
                  <div
                    className="border border-[#B45E3B] rounded-[50%] transition-all duration-500"
                    style={{
                      width: `${scalePercent}%`,
                      height: `${scalePercent}%`,
                    }}
                  />
                </div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#5E564C] mt-1.5 tabular-nums">
                  {current.diameter}
                </span>
              </div>
            </div>

            <p className="text-sm leading-[1.75] text-[#4E463D] font-light">
              {current.summary}
            </p>

            <dl className="divide-y divide-[#EDE6D8] border-t border-b border-[#EDE6D8] text-sm">
              {[
                ["Калибр", current.caliber],
                ["Корпус", current.material],
                ["Толщина профиля", current.thickness],
                ["Частота баланса", current.frequency],
                [
                  "Механизм",
                  `${current.components} деталей, ${current.jewels} камней`,
                ],
                ["Запас хода", current.powerReserve],
                ["Ежегодный тираж", current.edition],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="py-2.5 flex items-baseline justify-between gap-4"
                >
                  <dt className="text-[#6B6155]">{k}</dt>
                  <dd className="text-right text-[#1B1815] tabular-nums font-medium">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6B6155]">
                  Ориентир бутика
                </span>
                <span className="font-editorial text-2xl sm:text-3xl tabular-nums text-[#1B1815]">
                  {current.priceRub}
                </span>
                <span className="ml-2 text-xs text-[#6B6155] tabular-nums">
                  ({current.priceChf})
                </span>
              </div>

              <a
                href="#salons"
                onClick={() => onSelectForViewing(current.name)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#1B1815] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] hover:bg-[#B45E3B] transition-colors duration-300"
              >
                Заказать примерку
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
