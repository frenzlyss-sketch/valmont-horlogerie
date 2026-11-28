"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Lang } from "@/data/watches";

interface CinemaOpeningProps {
  lang: Lang;
  onComplete: () => void;
}

export default function CinemaOpening({ lang, onComplete }: CinemaOpeningProps) {
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"winding" | "parting">("winding");

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      const immediate = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 0);
      return () => window.clearTimeout(immediate);
    }

    const t1 = window.setTimeout(() => setPhase("parting"), 1150);
    const t2 = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1950);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "parting" ? 0 : 1 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 pointer-events-auto flex flex-col items-center justify-center bg-[#F6F1E7] text-[#161412] overflow-hidden"
        >
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: phase === "parting" ? "-100%" : 0 }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#EDE5D6] border-b border-[#D8CEBC]"
          />
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: phase === "parting" ? "100%" : 0 }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#F6F1E7]"
          />

          <motion.div
            initial={{ opacity: 1, scale: 0.96 }}
            animate={{
              opacity: phase === "parting" ? 0 : 1,
              scale: phase === "parting" ? 1.04 : 1,
            }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center px-6"
          >
            <div className="relative w-24 h-24 mb-7 flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#D8CEBC"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#C45C39"
                  strokeWidth="1.6"
                  strokeDasharray="326.7"
                  initial={{ strokeDashoffset: 326.7 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.05, ease: [0.33, 1, 0.68, 1] }}
                  transform="rotate(-90 60 60)"
                />
                <motion.g
                  animate={{ rotate: 180 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: "60px", originY: "60px" }}
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="24"
                    fill="none"
                    stroke="#161412"
                    strokeWidth="1.1"
                  />
                  <line
                    x1="60"
                    y1="36"
                    x2="60"
                    y2="84"
                    stroke="#161412"
                    strokeWidth="1"
                  />
                  <line
                    x1="36"
                    y1="60"
                    x2="84"
                    y2="60"
                    stroke="#161412"
                    strokeWidth="1"
                  />
                  <circle cx="60" cy="60" r="3.8" fill="#C45C39" />
                </motion.g>
              </svg>
            </div>

            <p className="text-[11px] uppercase tracking-[0.34em] text-[#C45C39] mb-2">
              Fleurier · 1894
            </p>
            <p className="font-editorial text-4xl sm:text-5xl tracking-[0.16em] font-normal whitespace-nowrap">
              VALMONT &amp; FILS
            </p>
          </motion.div>

          <button
            type="button"
            onClick={() => {
              setVisible(false);
              onComplete();
            }}
            className="relative z-10 mt-10 text-[11px] uppercase tracking-[0.22em] text-[#665C50] hover:text-[#161412] transition-colors cursor-pointer"
          >
            {lang === "en" ? "Enter" : "Войти"}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
