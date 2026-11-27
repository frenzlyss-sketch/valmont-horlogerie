"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { withBasePath } from "@/lib/assets";

const HERO_FACTS = [
  { label: "Корпус", value: "Платина 950, 39.5 мм" },
  { label: "Калибр", value: "VF-09, ручной завод" },
  { label: "Запас хода", value: "72 часа изохронно" },
  { label: "Выпуск", value: "12 экземпляров в год" },
];

export default function SlowMotionHero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 38,
    damping: 22,
    mass: 1.4,
  });

  const imageY = useTransform(smoothProgress, [0, 1], ["0%", "10%"]);
  const imageScale = useTransform(smoothProgress, [0, 1], [1, 1.07]);
  const copyY = useTransform(smoothProgress, [0, 1], ["0%", "6%"]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative bg-[#F5F1EA] text-[#0E1622] pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Editorial Left Column */}
          <motion.div
            style={{ y: copyY }}
            className="lg:col-span-5 space-y-7 z-10"
          >
            <p className="text-xs uppercase tracking-[0.26em] text-[#1F4778] font-medium">
              Мануфактура Флерье · Валь-де-Травер
            </p>

            <h1 className="font-editorial text-[2.85rem] sm:text-[3.75rem] lg:text-[4.65rem] leading-[1.03] font-normal tracking-[-0.015em] text-[#0E1622]">
              Время в архитектуре благородной стали
            </h1>

            <p className="text-base sm:text-[1.0625rem] leading-[1.7] text-[#394554] max-w-lg font-light">
              Новый мануфактурный Tourbillon Souverain объединяет необработанный
              нейзильбер, стрелки огневого воронения и титановую каретку массой
              0,29 грамма, собранную одним мастером за девять месяцев.
            </p>

            <div className="flex flex-wrap items-center gap-7 pt-2">
              <a
                href="#caliber-3d"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#1F4778] text-[#FAF8F4] text-xs uppercase tracking-[0.2em] hover:bg-[#15345B] transition-colors duration-500"
              >
                Изучить калибр в 3D
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#collection"
                className="text-xs uppercase tracking-[0.2em] text-[#0E1622] py-2 border-b border-[#8F8575] hover:border-[#1F4778] hover:text-[#1F4778] transition-colors duration-500"
              >
                Коллекция 2026
              </a>
            </div>
          </motion.div>

          {/* Clean Unobstructed Studio Photograph with Slow-Motion Parallax */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden bg-[#ECE6DA] aspect-[16/10] sm:aspect-[16/9]">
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
            </div>
          </div>
        </div>

        {/* Clean Architectural Specification Strip */}
        <div className="mt-14 lg:mt-20 pt-8 border-t border-[#DDD5C7] grid grid-cols-2 lg:grid-cols-4 gap-8">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="space-y-1.5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#5B6573]">
                {fact.label}
              </p>
              <p className="font-editorial text-xl sm:text-2xl text-[#0E1622] tabular-nums">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
