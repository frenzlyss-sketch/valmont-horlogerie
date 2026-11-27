"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { withBasePath } from "@/lib/assets";

const MARQUEE_ITEMS = [
  "Мануфактура Флерье",
  "Калибр VF-09 · 314 деталей",
  "Парящий турбийон 0,29 г",
  "28 800 полуколебаний в час",
  "Платина 950 и золото 5N",
  "Двойная сборка механизма",
];

interface SlowMotionHeroProps {
  introDone: boolean;
}

export default function SlowMotionHero({ introDone }: SlowMotionHeroProps) {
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
      className="relative bg-[#F6F1E7] text-[#161412] pt-4 pb-0 overflow-hidden"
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
              className="font-editorial text-[3.15rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.98] font-normal tracking-[-0.02em] text-[#161412]"
            >
              Тишина, измеренная в долях секунды
            </motion.h1>

            <motion.p
              initial={{ opacity: 0.95, y: 18 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 18 }}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg leading-[1.75] text-[#5B5247] max-w-xl font-light"
            >
              В сердце швейцарского Флерье девять месяцев ручной полировки
              превращают платину 950 и невесомую титановую каретку в живое
              дыхание механического времени.
            </motion.p>

            <motion.div
              initial={{ opacity: 0.95, y: 14 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 14 }}
              transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-8 pt-2"
            >
              <a
                href="#caliber-3d"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#C45C39] text-[#FAF7F2] text-xs uppercase tracking-[0.22em] hover:bg-[#A64829] transition-colors duration-500"
              >
                Войти в механизм
                <ArrowDown className="w-3.5 h-3.5" />
              </a>

              <a
                href="#collection"
                className="text-xs uppercase tracking-[0.22em] text-[#161412] py-2 border-b border-[#B7A993] hover:border-[#C45C39] hover:text-[#C45C39] transition-colors duration-400"
              >
                Четыре калибра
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
                  alt="Часы Valmont & Fils Tourbillon Souverain на блоке теплого известняка"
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

      {/* Continuous Slow-Motion Kinetic Ticker Ribbon */}
      <div className="relative z-10 border-t border-b border-[#DDD4C2] bg-[#EFE8DA] py-4 overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-12 whitespace-nowrap w-max"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="text-xs uppercase tracking-[0.26em] text-[#5B5247] flex items-center gap-12"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 bg-[#C45C39] rotate-45 inline-block" />
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
