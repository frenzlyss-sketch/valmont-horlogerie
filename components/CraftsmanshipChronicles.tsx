"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getCraftStages, type Lang } from "@/data/watches";
import { withBasePath } from "@/lib/assets";

export default function CraftsmanshipChronicles({ lang }: { lang: Lang }) {
  const containerRef = useRef<HTMLElement | null>(null);
  const craftStages = getCraftStages(lang);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const stages = gsap.utils.toArray<HTMLElement>(".craft-stage-row");

      stages.forEach((row) => {
        const media = row.querySelector<HTMLElement>(".craft-media-parallax");
        const copy = row.querySelector<HTMLElement>(".craft-copy-reveal");

        if (media) {
          gsap.fromTo(
            media,
            { y: -22, scale: 1.06 },
            {
              y: 22,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: row,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.8,
              },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { opacity: 0.25, y: 32 },
            {
              opacity: 1,
              y: 0,
              duration: 1.25,
              ease: "power3.out",
              scrollTrigger: {
                trigger: row,
                start: "top 82%",
                once: true,
              },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="craftsmanship"
      ref={containerRef}
      className="bg-[#FFFDF9] text-[#161412] py-24 lg:py-36 border-t border-[#DCD3C2]"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16 border-b border-[#DCD3C2]">
          <div className="lg:col-span-6">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C45C39] mb-3 font-medium">
              {lang === "en" ? "Atelier in Fleurier" : "Ателье во Флерье"}
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.05] font-normal">
              {lang === "en"
                ? "Chronicles of Hand Finishing"
                : "Хроника ручной отделки"}
            </h2>
          </div>
          <div className="lg:col-span-6 flex items-end">
            <p className="text-base leading-relaxed text-[#5B5247] max-w-xl font-light">
              {lang === "en"
                ? "Hidden surfaces inside bridges and pinions receive the exact same hand decoration as the dial side. No component leaves the watchmaker's bench without a personal hallmarked finish."
                : "Скрытые от взгляда внутренние поверхности мостов и трибов в механизмах Valmont & Fils обрабатываются с тем же усердием, что и циферблат. Ни одна деталь не покидает верстак без клейма мастера."}
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#E6DDD0]">
          {craftStages.map((stage, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={stage.number}
                className="craft-stage-row py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-7 overflow-hidden bg-[#EFE8DA] aspect-[16/10] ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <div className="craft-media-parallax w-full h-full will-change-transform">
                    <Image
                      src={withBasePath(stage.image)}
                      alt={stage.alt}
                      width={1280}
                      height={800}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={`craft-copy-reveal lg:col-span-5 space-y-6 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#DCD3C2] pb-4">
                    <span className="font-editorial text-2xl text-[#C45C39] tabular-nums">
                      {stage.number}
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#6B6155]">
                      {stage.subtitle}
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl sm:text-4xl leading-[1.1] font-normal">
                    {stage.title}
                  </h3>

                  <p className="text-sm sm:text-base leading-[1.78] text-[#5B5247] font-light">
                    {stage.description}
                  </p>

                  <div className="pt-3 flex items-baseline gap-4">
                    <span className="text-[11px] uppercase tracking-[0.2em] text-[#6B6155]">
                      {stage.metricLabel}:
                    </span>
                    <span className="font-editorial text-2xl text-[#161412] tabular-nums">
                      {stage.metricValue}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
