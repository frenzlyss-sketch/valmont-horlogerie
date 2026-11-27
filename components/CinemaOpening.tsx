"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CinemaOpeningProps {
  onComplete: () => void;
}

export default function CinemaOpening({ onComplete }: CinemaOpeningProps) {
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

    const t1 = window.setTimeout(() => setPhase("parting"), 1450);
    const t2 = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 2350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  const skipIntro = () => {
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "parting" ? 0 : 1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 pointer-events-auto flex flex-col items-center justify-center bg-[#FAF7F2] text-[#1B1815] overflow-hidden"
        >
          {/* Twin Architectural Shutter Blades */}
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: phase === "parting" ? "-100%" : 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 top-0 h-1/2 bg-[#F1ECE2] border-b border-[#DCD3C2]"
          />
          <motion.div
            initial={{ y: 0 }}
            animate={{ y: phase === "parting" ? "100%" : 0 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[#FAF7F2]"
          />

          {/* Center Horological Winding Instrument */}
          <motion.div
            initial={{ opacity: 1, scale: 0.96 }}
            animate={{
              opacity: phase === "parting" ? 0 : 1,
              scale: phase === "parting" ? 1.04 : 1,
            }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center justify-center text-center px-6"
          >
            <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
              <svg viewBox="0 0 120 120" className="w-full h-full">
                <circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#DCD3C2"
                  strokeWidth="1"
                />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  stroke="#B45E3B"
                  strokeWidth="1.5"
                  strokeDasharray="339.3"
                  initial={{ strokeDashoffset: 339.3 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.35, ease: [0.33, 1, 0.68, 1] }}
                  transform="rotate(-90 60 60)"
                />
                <motion.g
                  animate={{ rotate: 180 }}
                  transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originX: "60px", originY: "60px" }}
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="28"
                    fill="none"
                    stroke="#1B1815"
                    strokeWidth="1.1"
                  />
                  <line
                    x1="60"
                    y1="32"
                    x2="60"
                    y2="88"
                    stroke="#1B1815"
                    strokeWidth="1"
                  />
                  <line
                    x1="32"
                    y1="60"
                    x2="88"
                    y2="60"
                    stroke="#1B1815"
                    strokeWidth="1"
                  />
                  <circle cx="60" cy="60" r="4" fill="#B45E3B" />
                </motion.g>
              </svg>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-[11px] uppercase tracking-[0.34em] text-[#B45E3B] mb-3"
            >
              Флерье · Основана в 1894
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="font-editorial text-4xl sm:text-5xl tracking-[0.14em] font-normal whitespace-nowrap"
            >
              VALMONT &amp; FILS
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-xs uppercase tracking-[0.26em] text-[#5E564C] mt-4"
            >
              Хроника механического времени
            </motion.p>
          </motion.div>

          <button
            type="button"
            onClick={skipIntro}
            className="relative z-10 mt-12 text-[11px] uppercase tracking-[0.22em] text-[#5E564C] hover:text-[#1B1815] border-b border-transparent hover:border-[#B45E3B] pb-0.5 transition-colors cursor-pointer"
          >
            Пропустить вступление
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
