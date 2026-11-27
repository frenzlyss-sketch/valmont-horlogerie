"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { TIMEPIECES, type Timepiece } from "@/data/watches";
import { withBasePath } from "@/lib/assets";

const CATEGORIES = ["Все модели", "Турбийон", "Хронограф", "Хронометр"] as const;

interface CollectionShowcaseProps {
  onSelectForViewing: (referenceName: string) => void;
}

export default function CollectionShowcase({
  onSelectForViewing,
}: CollectionShowcaseProps) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("Все модели");
  const [inspected, setInspected] = useState<Timepiece | null>(null);
  const [inspectorSide, setInspectorSide] = useState<"dial" | "caseback">("dial");

  const filtered =
    activeCategory === "Все модели"
      ? TIMEPIECES
      : TIMEPIECES.filter((w) => w.collection === activeCategory);

  const openInspector = (watch: Timepiece) => {
    setInspectorSide("dial");
    setInspected(watch);
  };

  return (
    <section
      id="collection"
      className="bg-[#F5F1EA] text-[#0E1622] py-24 lg:py-32"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Heading + Minimalist Underline Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[#DDD5C7]">
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.24em] text-[#1F4778] mb-3">
              Избранные калибры
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] font-normal">
              Коллекция 2026 года
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Фильтр коллекции"
            className="flex flex-wrap items-center gap-7"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative pb-2.5 text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
                    active
                      ? "text-[#0E1622] font-medium"
                      : "text-[#5C6674] hover:text-[#0E1622]"
                  }`}
                >
                  {cat}
                  {active && (
                    <motion.span
                      layoutId="collectionTabUnderline"
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#1F4778]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Timepiece Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-16 pt-14">
          {filtered.map((watch, index) => (
            <motion.article
              key={watch.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.9,
                delay: (index % 2) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col"
            >
              {/* Clean Image Surface: Zero Overlays, Zero Pills, Pure Slow Zoom */}
              <button
                type="button"
                onClick={() => openInspector(watch)}
                className="relative w-full overflow-hidden bg-[#FAF8F4] aspect-[4/3] focus:outline-none text-left"
              >
                <Image
                  src={withBasePath(watch.image)}
                  alt={watch.name}
                  width={1000}
                  height={750}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="w-full h-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
              </button>

              <div className="pt-6 pb-4 border-b border-[#DDD5C7] flex-1 flex flex-col justify-between gap-5">
                <div className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.22em] text-[#5B6573] tabular-nums mb-1.5">
                      Ref. {watch.reference} · {watch.material}
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl text-[#0E1622] font-normal">
                      {watch.name}
                    </h3>
                  </div>
                  <p className="text-sm sm:text-base text-[#0E1622] tabular-nums whitespace-nowrap">
                    {watch.priceRub}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#45505F] font-light">
                  {watch.summary}
                </p>

                <div className="flex items-center justify-between pt-1 text-xs uppercase tracking-[0.18em]">
                  <span className="text-[#5B6573] tabular-nums">
                    {watch.diameter} · {watch.powerReserve}
                  </span>
                  <button
                    type="button"
                    onClick={() => openInspector(watch)}
                    className="inline-flex items-center gap-1.5 text-[#1F4778] hover:text-[#0E1622] transition-colors"
                  >
                    Детали и калибр
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Editorial Timepiece & Caseback Inspector Drawer */}
      <AnimatePresence>
        {inspected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={inspected.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#0D1520]/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setInspected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-[#FAF8F4] text-[#0E1622] border border-[#DDD5C7] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Visual Switcher: Dial vs Caseback */}
                <div className="lg:col-span-6 bg-[#EDE7DC] flex flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center gap-6 border-b border-[#D6CEC0] pb-3 mb-5">
                    <button
                      type="button"
                      onClick={() => setInspectorSide("dial")}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors ${
                        inspectorSide === "dial"
                          ? "border-[#1F4778] text-[#0E1622] font-medium"
                          : "border-transparent text-[#606A78]"
                      }`}
                    >
                      Циферблат
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectorSide("caseback")}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors ${
                        inspectorSide === "caseback"
                          ? "border-[#1F4778] text-[#0E1622] font-medium"
                          : "border-transparent text-[#606A78]"
                      }`}
                    >
                      Задняя крышка и калибр
                    </button>
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F1EA]">
                    <Image
                      src={withBasePath(
                        inspectorSide === "dial"
                          ? inspected.image
                          : inspected.casebackImage
                      )}
                      alt={
                        inspectorSide === "dial"
                          ? inspected.name
                          : `${inspected.name}: вид калибра`
                      }
                      width={1000}
                      height={750}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className="text-xs text-[#4E5968] mt-4 leading-relaxed">
                    {inspectorSide === "dial"
                      ? inspected.dialDescription
                      : `${inspected.caliber} · ${inspected.components} деталей, ${inspected.jewels} рубиновых камней, частота ${inspected.frequency}`}
                  </p>
                </div>

                {/* Right Technical Specifications */}
                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#1F4778] tabular-nums">
                          Ref. {inspected.reference} · {inspected.collection}
                        </p>
                        <h3 className="font-editorial text-3xl sm:text-4xl mt-1">
                          {inspected.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setInspected(null)}
                        aria-label="Закрыть карточку"
                        className="p-2 text-[#4E5968] hover:text-[#0E1622]"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="text-sm leading-relaxed text-[#3D4857] mt-4">
                      {inspected.summary}
                    </p>

                    <dl className="mt-7 divide-y divide-[#E4DDD0] border-t border-b border-[#E4DDD0] text-sm">
                      {[
                        ["Калибр", inspected.caliber],
                        ["Материал корпуса", inspected.material],
                        [
                          "Габариты",
                          `${inspected.diameter} × ${inspected.thickness}`,
                        ],
                        ["Частота баланса", inspected.frequency],
                        [
                          "Конструкция",
                          `${inspected.components} деталей, ${inspected.jewels} камней`,
                        ],
                        ["Запас хода", inspected.powerReserve],
                        ["Годовая квота", inspected.edition],
                      ].map(([k, v]) => (
                        <div
                          key={k}
                          className="py-2.5 flex items-baseline justify-between gap-4"
                        >
                          <dt className="text-[#5E6877]">{k}</dt>
                          <dd className="text-right text-[#0E1622] tabular-nums font-medium">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#606A78]">
                        Ориентир бутика
                      </span>
                      <span className="font-editorial text-2xl tabular-nums">
                        {inspected.priceRub}
                      </span>
                      <span className="ml-2 text-xs text-[#5E6877] tabular-nums">
                        ({inspected.priceChf})
                      </span>
                    </div>

                    <a
                      href="#salons"
                      onClick={() => {
                        onSelectForViewing(inspected.name);
                        setInspected(null);
                      }}
                      className="inline-block text-center px-6 py-3.5 bg-[#1F4778] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#143257] transition-colors"
                    >
                      Запросить просмотр
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
