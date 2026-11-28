"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { getTimepieces, type Lang, type Timepiece } from "@/data/watches";
import { withBasePath } from "@/lib/assets";

interface CollectionShowcaseProps {
  lang: Lang;
  onSelectForViewing: (referenceName: string) => void;
}

function ParallaxTiltCard({
  watch,
  index,
  lang,
  onInspect,
}: {
  watch: Timepiece;
  index: number;
  lang: Lang;
  onInspect: (w: Timepiece) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -ny * 5, ry: nx * 5 });
  };

  return (
    <motion.article
      initial={{ opacity: 0.2, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 1.0,
        delay: (index % 2) * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group space-y-5"
    >
      <button
        type="button"
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        onClick={() => onInspect(watch)}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="block w-full overflow-hidden bg-[#EFE8DA] aspect-[4/3] focus:outline-none text-left cursor-pointer"
      >
        <Image
          src={withBasePath(watch.image)}
          alt={watch.name}
          width={1000}
          height={750}
          sizes="(max-width: 768px) 100vw, 45vw"
          className="w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
        />
      </button>

      <div className="flex items-baseline justify-between gap-4 border-b border-[#DCD3C2] pb-4">
        <div>
          <span className="block text-[11px] uppercase tracking-[0.22em] text-[#C45C39] tabular-nums mb-1">
            {watch.reference} · {watch.material}
          </span>
          <h3 className="font-editorial text-3xl sm:text-[2.15rem] leading-tight text-[#11100E] font-normal">
            {watch.name}
          </h3>
        </div>
        <span className="text-sm sm:text-base text-[#11100E] tabular-nums whitespace-nowrap">
          {watch.priceRub}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[#5B5247] font-light max-w-md">
        {watch.summary}
      </p>

      <button
        type="button"
        onClick={() => onInspect(watch)}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#11100E] hover:text-[#C45C39] transition-colors cursor-pointer"
      >
        {lang === "en" ? "Inspect Calibre" : "Рассмотреть калибр"}
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
    </motion.article>
  );
}

export default function CollectionShowcase({
  lang,
  onSelectForViewing,
}: CollectionShowcaseProps) {
  const timepieces = getTimepieces(lang);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [inspected, setInspected] = useState<Timepiece | null>(null);
  const [inspectorSide, setInspectorSide] = useState<"dial" | "caseback">(
    "dial"
  );
  const [macroPan, setMacroPan] = useState({
    active: false,
    xPct: 50,
    yPct: 50,
  });

  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 24,
    mass: 1.2,
  });
  const leftColY = useTransform(smooth, [0, 1], ["0px", "-28px"]);
  const rightColY = useTransform(smooth, [0, 1], ["36px", "-56px"]);

  const macroSrc = withBasePath("/images/macro-tourbillon.webp");
  const modalImgSrc = inspected
    ? withBasePath(
        inspectorSide === "dial" ? inspected.image : inspected.casebackImage
      )
    : "";

  const leftWatches = timepieces.filter((_, i) => i % 2 === 0);
  const rightWatches = timepieces.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="collection"
      className="bg-[#F6F1E7] text-[#11100E] py-24 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Matte Black Editorial Macro Contrast Block */}
        <div className="bg-[#11100E] text-[#F6F1E7] grid grid-cols-1 lg:grid-cols-12 items-center mb-24 lg:mb-32">
          <div className="lg:col-span-7">
            <div
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setMacroPan({
                  active: true,
                  xPct: ((e.clientX - r.left) / r.width) * 100,
                  yPct: ((e.clientY - r.top) / r.height) * 100,
                });
              }}
              onMouseLeave={() =>
                setMacroPan({ active: false, xPct: 50, yPct: 50 })
              }
              className="relative overflow-hidden aspect-[16/10] cursor-zoom-in"
            >
              <Image
                src={macroSrc}
                alt={
                  lang === "en"
                    ? "Macro view of Valmont & Fils tourbillon cage and guilloche dial"
                    : "Макросъемка турбийона и гильоше Valmont & Fils"
                }
                width={1280}
                height={853}
                sizes="(max-width: 1024px) 100vw, 58vw"
                style={{
                  transformOrigin: `${macroPan.xPct}% ${macroPan.yPct}%`,
                  transform: macroPan.active ? "scale(1.42)" : "scale(1)",
                  transition: "transform 0.85s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C45C39] font-medium">
              {lang === "en" ? "Optical Loupe" : "Оптическое созерцание"}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.04] font-normal text-[#FAF7F2]">
              {lang === "en"
                ? "Light under ten-power magnification"
                : "Свет под десятикратной лупой"}
            </h2>
            <p className="text-sm sm:text-base leading-[1.78] text-[#B8AFA2] font-light">
              {lang === "en"
                ? "Sweep across the tourbillon carriage: hover over the frame to inspect every mirror-beveled screw head and hand-engraved bridge."
                : "Проведите взглядом по каретке турбийона: наведите на кадр, чтобы приблизить зеркальную фаску каждого винта и ручную гравировку мостов."}
            </p>
          </div>
        </div>

        {/* Staggered Opposing-Parallax 4-Piece Gallery */}
        <div className="pb-12">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C45C39] mb-3 font-medium">
            {lang === "en" ? "2026 Haute Horlogerie Collection" : "Собрание 2026 года"}
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl leading-[1.02] font-normal max-w-3xl text-[#11100E]">
            {lang === "en" ? "Four essays on precision" : "Четыре истории о точности"}
          </h2>
        </div>

        <div
          ref={galleryRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-20 pt-8"
        >
          <motion.div style={{ y: leftColY }} className="space-y-20">
            {leftWatches.map((w, i) => (
              <ParallaxTiltCard
                key={w.id}
                watch={w}
                index={i * 2}
                lang={lang}
                onInspect={(item) => {
                  setInspectorSide("dial");
                  setInspected(item);
                }}
              />
            ))}
          </motion.div>

          <motion.div
            style={{ y: rightColY }}
            className="space-y-20 md:pt-16"
          >
            {rightWatches.map((w, i) => (
              <ParallaxTiltCard
                key={w.id}
                watch={w}
                index={i * 2 + 1}
                lang={lang}
                onInspect={(item) => {
                  setInspectorSide("dial");
                  setInspected(item);
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Luminous Daylight Detail Lightbox */}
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
            className="fixed inset-0 z-50 bg-[#11100E]/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setInspected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-[#FAF7F2] text-[#11100E] border border-[#DCD3C2] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-6 bg-[#EFE8DA] flex flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center gap-6 border-b border-[#DCD3C2] pb-3 mb-5">
                    <button
                      type="button"
                      onClick={() => setInspectorSide("dial")}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                        inspectorSide === "dial"
                          ? "border-[#C45C39] text-[#11100E] font-medium"
                          : "border-transparent text-[#665C50]"
                      }`}
                    >
                      {lang === "en" ? "Dial Side" : "Циферблат"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectorSide("caseback")}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                        inspectorSide === "caseback"
                          ? "border-[#C45C39] text-[#11100E] font-medium"
                          : "border-transparent text-[#665C50]"
                      }`}
                    >
                      {lang === "en"
                        ? "Caseback & Calibre"
                        : "Задняя крышка и калибр"}
                    </button>
                  </div>

                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1E7] group">
                    <Image
                      src={modalImgSrc}
                      alt={inspected.name}
                      width={1000}
                      height={750}
                      className="w-full h-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.08]"
                    />
                  </div>

                  <p className="text-xs text-[#5E5449] mt-4 leading-relaxed">
                    {inspectorSide === "dial"
                      ? inspected.dialDescription
                      : lang === "en"
                      ? `${inspected.caliber} · ${inspected.components} parts, ${inspected.jewels} ruby jewels, ${inspected.frequency}`
                      : `${inspected.caliber} · ${inspected.components} деталей, ${inspected.jewels} рубиновых камней, частота ${inspected.frequency}`}
                  </p>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between bg-[#FFFDF9]">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C45C39] tabular-nums">
                          Ref. {inspected.reference} · {inspected.collection}
                        </p>
                        <h3 className="font-editorial text-3xl sm:text-4xl mt-1">
                          {inspected.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setInspected(null)}
                        aria-label={
                          lang === "en" ? "Close dossier" : "Закрыть карточку"
                        }
                        className="p-2 text-[#665C50] hover:text-[#11100E] cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="text-sm leading-relaxed text-[#574E44] mt-4 font-light">
                      {inspected.summary}
                    </p>

                    <dl className="mt-7 divide-y divide-[#EAE2D3] border-t border-b border-[#EAE2D3] text-sm">
                      {[
                        [lang === "en" ? "Calibre" : "Калибр", inspected.caliber],
                        [
                          lang === "en" ? "Case Material" : "Материал корпуса",
                          inspected.material,
                        ],
                        [
                          lang === "en" ? "Dimensions" : "Габариты",
                          `${inspected.diameter} × ${inspected.thickness}`,
                        ],
                        [
                          lang === "en" ? "Balance Frequency" : "Частота баланса",
                          inspected.frequency,
                        ],
                        [
                          lang === "en" ? "Architecture" : "Конструкция",
                          lang === "en"
                            ? `${inspected.components} parts, ${inspected.jewels} jewels`
                            : `${inspected.components} деталей, ${inspected.jewels} камней`,
                        ],
                        [
                          lang === "en" ? "Power Reserve" : "Запас хода",
                          inspected.powerReserve,
                        ],
                        [
                          lang === "en" ? "Annual Allocation" : "Годовая квота",
                          inspected.edition,
                        ],
                      ].map(([k, v]) => (
                        <div
                          key={k}
                          className="py-2.5 flex items-baseline justify-between gap-4"
                        >
                          <dt className="text-[#6B6155]">{k}</dt>
                          <dd className="text-right text-[#11100E] tabular-nums font-medium">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6B6155]">
                        {lang === "en" ? "Boutique Allocation" : "Ориентир бутика"}
                      </span>
                      <span className="font-editorial text-2xl tabular-nums">
                        {inspected.priceRub}
                      </span>
                      <span className="ml-2 text-xs text-[#6B6155] tabular-nums">
                        ({inspected.priceChf})
                      </span>
                    </div>

                    <a
                      href="#salons"
                      onClick={() => {
                        onSelectForViewing(inspected.name);
                        setInspected(null);
                      }}
                      className="inline-block text-center px-6 py-3.5 bg-[#11100E] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] hover:bg-[#C45C39] transition-colors"
                    >
                      {lang === "en" ? "Request Viewing" : "Запросить просмотр"}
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
