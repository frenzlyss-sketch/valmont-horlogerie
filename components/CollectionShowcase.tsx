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
import { TIMEPIECES, type Timepiece } from "@/data/watches";
import { withBasePath } from "@/lib/assets";

interface CollectionShowcaseProps {
  onSelectForViewing: (referenceName: string) => void;
}

function ParallaxTiltCard({
  watch,
  index,
  onInspect,
}: {
  watch: Timepiece;
  index: number;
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
        data-cursor="Изучить"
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
          <h3 className="font-editorial text-3xl sm:text-[2.15rem] leading-tight text-[#161412] font-normal">
            {watch.name}
          </h3>
        </div>
        <span className="text-sm sm:text-base text-[#161412] tabular-nums whitespace-nowrap">
          {watch.priceRub}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-[#5B5247] font-light max-w-md">
        {watch.summary}
      </p>

      <button
        type="button"
        onClick={() => onInspect(watch)}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#161412] hover:text-[#C45C39] transition-colors cursor-pointer"
      >
        Открыть калибр и лупу
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
    </motion.article>
  );
}

export default function CollectionShowcase({
  onSelectForViewing,
}: CollectionShowcaseProps) {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const [inspected, setInspected] = useState<Timepiece | null>(null);
  const [inspectorSide, setInspectorSide] = useState<"dial" | "caseback">(
    "dial"
  );
  const [macroLoupe, setMacroLoupe] = useState({
    active: false,
    xPct: 50,
    yPct: 50,
    px: 0,
    py: 0,
  });
  const [modalLoupe, setModalLoupe] = useState({
    active: false,
    xPct: 50,
    yPct: 50,
    px: 0,
    py: 0,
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

  const leftWatches = TIMEPIECES.filter((_, i) => i % 2 === 0);
  const rightWatches = TIMEPIECES.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="collection"
      className="bg-[#F6F1E7] text-[#161412] py-24 lg:py-36"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Featured Live Macro Loupe Spread (Immediate Sensory Immersion) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-24 lg:pb-32">
          <div className="lg:col-span-7">
            <div
              data-cursor="2.2x Лупа"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const px = e.clientX - r.left;
                const py = e.clientY - r.top;
                setMacroLoupe({
                  active: true,
                  xPct: (px / r.width) * 100,
                  yPct: (py / r.height) * 100,
                  px,
                  py,
                });
              }}
              onMouseLeave={() =>
                setMacroLoupe((p) => ({ ...p, active: false }))
              }
              className="relative overflow-hidden bg-[#ECE4D4] aspect-[16/10] cursor-crosshair"
            >
              <Image
                src={macroSrc}
                alt="Макросъемка турбийона и гильоше Valmont & Fils"
                width={1280}
                height={853}
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="w-full h-full object-cover"
              />
              {macroLoupe.active && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden md:block absolute w-48 h-48 rounded-[50%] border-2 border-[#C45C39] shadow-[0_18px_48px_rgba(22,20,18,0.28)]"
                  style={{
                    left: `${macroLoupe.px - 96}px`,
                    top: `${macroLoupe.py - 96}px`,
                    backgroundImage: `url(${macroSrc})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "220% 220%",
                    backgroundPosition: `${macroLoupe.xPct}% ${macroLoupe.yPct}%`,
                  }}
                />
              )}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C45C39] font-medium">
              Оптическое созерцание
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.04] font-normal">
              Свет под десятикратной лупой
            </h2>
            <p className="text-base leading-[1.78] text-[#5B5247] font-light">
              Наведите курсор на макроснимок каретки турбийона, чтобы рассмотреть
              зеркальную фаску каждого винта и текстуру ручного гильоше в
              2,2-кратном приближении.
            </p>
          </div>
        </div>

        {/* Staggered Opposing-Parallax 4-Piece Gallery */}
        <div className="pb-12">
          <p className="text-xs uppercase tracking-[0.26em] text-[#C45C39] mb-3 font-medium">
            Собрание 2026 года
          </p>
          <h2 className="font-editorial text-4xl sm:text-6xl leading-[1.02] font-normal max-w-3xl">
            Четыре истории о точности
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
                onInspect={(item) => {
                  setInspectorSide("dial");
                  setInspected(item);
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Luminous Daylight Detail & Optical Loupe Modal */}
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
            className="fixed inset-0 z-50 bg-[#161412]/45 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setInspected(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl bg-[#FAF7F2] text-[#161412] border border-[#DCD3C2] overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-6 bg-[#EFE8DA] flex flex-col justify-between p-6 sm:p-8">
                  <div className="flex items-center gap-6 border-b border-[#DCD3C2] pb-3 mb-5">
                    <button
                      type="button"
                      onClick={() => setInspectorSide("dial")}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                        inspectorSide === "dial"
                          ? "border-[#C45C39] text-[#161412] font-medium"
                          : "border-transparent text-[#665C50]"
                      }`}
                    >
                      Циферблат
                    </button>
                    <button
                      type="button"
                      onClick={() => setInspectorSide("caseback")}
                      className={`text-xs uppercase tracking-[0.2em] pb-1 border-b transition-colors cursor-pointer ${
                        inspectorSide === "caseback"
                          ? "border-[#C45C39] text-[#161412] font-medium"
                          : "border-transparent text-[#665C50]"
                      }`}
                    >
                      Задняя крышка и калибр
                    </button>
                  </div>

                  <div
                    onMouseMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      const px = e.clientX - r.left;
                      const py = e.clientY - r.top;
                      setModalLoupe({
                        active: true,
                        xPct: (px / r.width) * 100,
                        yPct: (py / r.height) * 100,
                        px,
                        py,
                      });
                    }}
                    onMouseLeave={() =>
                      setModalLoupe((p) => ({ ...p, active: false }))
                    }
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#F6F1E7] cursor-crosshair"
                  >
                    <Image
                      src={modalImgSrc}
                      alt={inspected.name}
                      width={1000}
                      height={750}
                      className="w-full h-full object-cover"
                    />
                    {modalLoupe.active && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none hidden md:block absolute w-40 h-40 rounded-[50%] border-2 border-[#C45C39] shadow-[0_14px_38px_rgba(22,20,18,0.25)]"
                        style={{
                          left: `${modalLoupe.px - 80}px`,
                          top: `${modalLoupe.py - 80}px`,
                          backgroundImage: `url(${modalImgSrc})`,
                          backgroundRepeat: "no-repeat",
                          backgroundSize: "220% 220%",
                          backgroundPosition: `${modalLoupe.xPct}% ${modalLoupe.yPct}%`,
                        }}
                      />
                    )}
                  </div>

                  <p className="text-xs text-[#5E5449] mt-4 leading-relaxed">
                    {inspectorSide === "dial"
                      ? inspected.dialDescription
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
                        aria-label="Закрыть карточку"
                        className="p-2 text-[#665C50] hover:text-[#161412] cursor-pointer"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <p className="text-sm leading-relaxed text-[#574E44] mt-4 font-light">
                      {inspected.summary}
                    </p>

                    <dl className="mt-7 divide-y divide-[#EAE2D3] border-t border-b border-[#EAE2D3] text-sm">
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
                          <dt className="text-[#6B6155]">{k}</dt>
                          <dd className="text-right text-[#161412] tabular-nums font-medium">
                            {v}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <span className="block text-[11px] uppercase tracking-[0.18em] text-[#6B6155]">
                        Ориентир бутика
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
                      className="inline-block text-center px-6 py-3.5 bg-[#C45C39] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] hover:bg-[#A64829] transition-colors"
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
