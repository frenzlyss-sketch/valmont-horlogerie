"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import CinemaOpening from "@/components/CinemaOpening";
import Header from "@/components/Header";
import SlowMotionHero from "@/components/SlowMotionHero";
import Caliber3DChamber from "@/components/Caliber3DChamber";
import CollectionShowcase from "@/components/CollectionShowcase";
import CraftsmanshipChronicles from "@/components/CraftsmanshipChronicles";
import SalonConcierge from "@/components/SalonConcierge";
import Footer from "@/components/Footer";
import FilmDirectorBar from "@/components/FilmDirectorBar";
import { TIMEPIECES } from "@/data/watches";

export default function MaisonClientExperience() {
  const [introDone, setIntroDone] = useState(false);
  const [isFilmPlaying, setIsFilmPlaying] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string>(
    TIMEPIECES[0].name
  );
  const [selectionEpoch, setSelectionEpoch] = useState<number>(0);
  const rafRef = useRef<number | null>(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const stopFilm = useCallback(() => {
    setIsFilmPlaying(false);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isFilmPlaying) return;

    let last = performance.now();
    const pxPerSecond = 118; // Deliberate slow-motion luxury film glide

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 4) {
        stopFilm();
        return;
      }

      window.scrollBy({ top: pxPerSecond * dt, behavior: "instant" });
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);

    const interrupt = () => stopFilm();
    window.addEventListener("wheel", interrupt, { passive: true });
    window.addEventListener("touchstart", interrupt, { passive: true });

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("wheel", interrupt);
      window.removeEventListener("touchstart", interrupt);
    };
  }, [isFilmPlaying, stopFilm]);

  const toggleFilm = () => {
    if (isFilmPlaying) {
      stopFilm();
    } else {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 20) {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      setIsFilmPlaying(true);
    }
  };

  return (
    <>
      <CinemaOpening onComplete={handleIntroComplete} />
      <Header isFilmPlaying={isFilmPlaying} onToggleFilm={toggleFilm} />
      <main>
        <SlowMotionHero
          introDone={introDone}
          onStartFilm={() => setIsFilmPlaying(true)}
        />
        <Caliber3DChamber />
        <CollectionShowcase
          onSelectForViewing={(name) => {
            setSelectedModel(name);
            setSelectionEpoch((n) => n + 1);
          }}
        />
        <CraftsmanshipChronicles />
        <SalonConcierge
          key={selectionEpoch}
          selectedModel={selectedModel}
          onChangeModel={setSelectedModel}
        />
      </main>
      <Footer />
      <FilmDirectorBar isPlaying={isFilmPlaying} onTogglePlay={toggleFilm} />
    </>
  );
}
