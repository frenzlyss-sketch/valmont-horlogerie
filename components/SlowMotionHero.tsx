"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { withBasePath } from "@/lib/assets";
import type { Lang } from "@/data/watches";

const RIBBON_STATEMENTS_BY_LANG: Record<Lang, string[]> = {
  ru: [
    "Мануфактура Флерье",
    "Калибр VF-09",
    "314 деталей ручной сборки",
    "28 800 полуколебаний в час",
    "Платина 950 и золото 5N",
    "Двойная сборка механизма",
  ],
  en: [
    "Fleurier Manufacture",
    "Calibre VF-09",
    "314 Hand-Finished Parts",
    "28,800 Vibrations Per Hour",
    "Platinum 950 & 5N Rose Gold",
    "Double Movement Assembly",
  ],
};

interface SlowMotionHeroProps {
  lang: Lang;
  introDone: boolean;
}

export default function SlowMotionHero({ lang, introDone }: SlowMotionHeroProps) {
  const ribbonStatements = RIBBON_STATEMENTS_BY_LANG[lang];
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 34,
    damping: 22,
    mass: 1.5,
  });

  const watermarkX = useTransform(smooth, [0, 1], ["0%", "-10%"]);
  const imageY = useTransform(smooth, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(smooth, [0, 1], [1, 1.09]);
  const copyY = useTransform(smooth, [0, 1], ["0%", "18%"]);
  const copyOpacity = useTransform(smooth, [0, 0.72], [1, 0.15]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative bg-[#F6F1E7] text-[#11100E] pt-4 pb-0 overflow-hidden"
    >
      {/* Sweeping Kinetic Background Numerals */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none select-none absolute top-8 -right-12 lg:right-0 font-editorial text-[11rem] sm:text-[18rem] lg:text-[26rem] leading-none text-[#ECE4D5] tracking-tighter z-0"
      >
        1894
      </motion.div>

      <div className="relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 pt-6 pb-16 lg:pt-12 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Poetic Giant Editorial Column */}
          <motion.div
            style={{ y: copyY, opacity: copyOpacity }}
            className="lg:col-span-6 space-y-8"
          >
            <motion.p
              initial={{ opacity: 0.9, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.9, y: 12 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs uppercase tracking-[0.28em] text-[#C45C39] font-medium"
            >
              Val-de-Travers · Haute Horlogerie
            </motion.p>

            <motion.h1
              initial={{ opacity: 0.95, y: 24 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 24 }}
              transition={{ duration: 1.0, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[3.15rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.98] font-normal tracking-[-0.02em] text-[#11100E]"
            >
              {lang === "en"
                ? "Silence measured in fractions of a second"
                : "Тишина, измеренная в долях секунды"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0.95, y: 18 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 18 }}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg leading-[1.75] text-[#5B5247] max-w-xl font-light"
            >
              {lang === "en"
                ? "In the Swiss valley of Fleurier, nine months of patient hand-beveling shape solid Platinum 950 and a weightless titanium cage into living mechanical time."
                : "В сердце швейцарского Флерье девять месяцев ручной полировки превращают платину 950 и невесомую титановую каретку в живое дыхание механического времени."}
            </motion.p>

            <motion.div
              initial={{ opacity: 0.95, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 14 }}
              transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-8 pt-2"
            >
              <a
                href="#caliber-3d"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#11100E] text-[#F6F1E7] text-xs uppercase tracking-[0.22em] hover:bg-[#C45C39] transition-colors duration-500"
              >
                {lang === "en" ? "Enter the Movement" : "Войти в механизм"}
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="#collection"
                className="text-xs uppercase tracking-[0.22em] text-[#11100E] py-2 border-b border-[#11100E] hover:border-[#C45C39] hover:text-[#C45C39] transition-colors duration-400"
              >
                {lang === "en" ? "Four Calibres" : "Четыре калибра"}
              </a>
            </motion.div>
          </motion.div>

          {/* Bleed-Right Sculptural Studio Frame */}
          <div className="lg:col-span-6 lg:-mr-16">
            <motion.div
              initial={{ scale: 1.05 }}
              animate={introDone ? { scale: 1 } : { scale: 1.05 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden bg-[#EAE2D3] aspect-[4/3] sm:aspect-[16/11] lg:aspect-[6/5]"
            >
              <motion.div
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full will-change-transform"
              >
                <Image
                  src={withBasePath("/images/hero-tourbillon.webp")}
                  alt={
                    lang === "en"
                      ? "Valmont & Fils Tourbillon Souverain resting on warm limestone"
                      : "Часы Valmont & Fils Tourbillon Souverain на блоке теплого известняка"
                  }
                  width={1376}
                  height={768}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="w-full h-full object-cover animate-slow-breath"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Architectural Matte Black Contrast Editorial Ribbon */}
      <div className="relative z-10 bg-[#11100E] text-[#F6F1E7] py-5 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="flex items-center whitespace-nowrap w-max"
        >
          {[...ribbonStatements, ...ribbonStatements].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-editorial text-lg sm:text-xl tracking-[0.06em] text-[#EFE8DA] flex items-center"
            >
              <span className="px-8 sm:px-12">{item}</span>
              <span className="w-8 h-px bg-[#5C5348]" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
