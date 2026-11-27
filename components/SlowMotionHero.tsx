"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { withBasePath } from "@/lib/assets";

const HERO_FACTS = [
  { label: "Корпус", value: "Платина 950, 39.5 мм" },
  { label: "Калибр", value: "VF-09, 8 слоев" },
  { label: "Запас хода", value: "72 часа изохронно" },
  { label: "Тираж", value: "12 экземпляров в год" },
];

interface SlowMotionHeroProps {
  introDone: boolean;
  onStartFilm: () => void;
}

export default function SlowMotionHero({
  introDone,
  onStartFilm,
}: SlowMotionHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 36,
    damping: 22,
    mass: 1.4,
  });

  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "11%"]);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.07]);
  const copyY = useTransform(smoothProgress, [0, 1], ["0%", "7%"]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative bg-[#FAF7F2] text-[#1B1815] pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Staggered Editorial Title Column */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-5 space-y-7 z-10"
          >
            <motion.p
              initial={{ opacity: 0.9, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.9, y: 12 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="text-xs uppercase tracking-[0.26em] text-[#B45E3B] font-medium"
            >
              Акт I · Мануфактура Флерье · 1894
            </motion.p>

            <motion.h1
              initial={{ opacity: 0.95, y: 20 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 20 }}
              transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial text-[2.85rem] sm:text-[3.75rem] lg:text-[4.65rem] leading-[1.02] font-normal tracking-[-0.015em] text-[#1B1815]"
            >
              Время, рожденное в свете платины и бронзы
            </motion.h1>

            <motion.p
              initial={{ opacity: 0.95, y: 16 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 16 }}
              transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-[1.0625rem] leading-[1.72] text-[#5E564C] max-w-lg font-light"
            >
              Интерактивный фильм о создании Tourbillon Souverain. Прокрутите
              страницу или запустите непрерывный кинопросмотр, чтобы в
              замедленном времени увидеть восемь уровней калибра VF-09, дышащую
              спираль Бреге и работу часовщика.
            </motion.p>

            <motion.div
              initial={{ opacity: 0.95, y: 12 }}
              animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0.95, y: 12 }}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-6 pt-2"
            >
              <button
                type="button"
                onClick={onStartFilm}
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#B45E3B] text-[#FAF7F2] text-xs uppercase tracking-[0.2em] hover:bg-[#964A2C] transition-colors duration-500 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Смотреть как фильм
              </button>

              <a
                href="#caliber-3d"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#1B1815] py-2 border-b border-[#B8AA95] hover:border-[#B45E3B] hover:text-[#B45E3B] transition-colors duration-500"
              >
                Разобрать калибр в 3D
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Clean Unobstructed Studio Frame with Slow-Motion Breath */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ scale: 1.04 }}
              animate={introDone ? { scale: 1 } : { scale: 1.04 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden bg-[#EFE9DE] aspect-[16/10] sm:aspect-[16/9]"
            >
              <motion.div
                style={{ y: imageY, scale: imageScale }}
                className="w-full h-full will-change-transform"
              >
                <Image
                  src={withBasePath("/images/hero-tourbillon.webp")}
                  alt="Наручные часы Valmont & Fils Tourbillon Souverain в платине 950 на известняке"
                  width={1376}
                  height={768}
                  priority
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="w-full h-full object-cover animate-slow-breath"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Minimalist Travertine Spec Strip */}
        <div className="mt-14 lg:mt-20 pt-8 border-t border-[#DCD3C2] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6155]">
                {fact.label}
              </p>
              <p className="font-editorial text-xl sm:text-2xl text-[#1B1815] tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
