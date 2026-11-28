"use client";

import React, { useCallback, useEffect, useState } from "react";
import CinemaOpening from "@/components/CinemaOpening";
import Header from "@/components/Header";
import SlowMotionHero from "@/components/SlowMotionHero";
import Caliber3DChamber from "@/components/Caliber3DChamber";
import CollectionShowcase from "@/components/CollectionShowcase";
import CraftsmanshipChronicles from "@/components/CraftsmanshipChronicles";
import SalonConcierge from "@/components/SalonConcierge";
import Footer from "@/components/Footer";
import { TIMEPIECES, type Lang } from "@/data/watches";

export default function MaisonClientExperience() {
  const [introDone, setIntroDone] = useState(false);
  const [lang, setLang] = useState<Lang>("ru");
  const [selectedModel, setSelectedModel] = useState<string>(
    TIMEPIECES[0].name
  );
  const [selectionEpoch, setSelectionEpoch] = useState<number>(0);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      if (params.get("lang") === "en") {
        setLang("en");
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "en"
        ? "Valmont & Fils | Haute Horlogerie Manufacture, Fleurier 1894"
        : "Valmont & Fils | Мануфактура высокого часового искусства, Флерье";
  }, [lang]);

  const handleChangeLang = useCallback((nextLang: Lang) => {
    setLang(nextLang);
    const url = new URL(window.location.href);
    if (nextLang === "en") {
      url.searchParams.set("lang", "en");
    } else {
      url.searchParams.delete("lang");
    }
    window.history.replaceState({}, "", url.toString());
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <CinemaOpening lang={lang} onComplete={handleIntroComplete} />
      <Header lang={lang} onChangeLang={handleChangeLang} />
      <main>
        <SlowMotionHero lang={lang} introDone={introDone} />
        <Caliber3DChamber lang={lang} />
        <CollectionShowcase
          lang={lang}
          onSelectForViewing={(name) => {
            setSelectedModel(name);
            setSelectionEpoch((n) => n + 1);
          }}
        />
        <CraftsmanshipChronicles lang={lang} />
        <SalonConcierge
          key={`${selectionEpoch}-${lang}`}
          lang={lang}
          selectedModel={selectedModel}
          onChangeModel={setSelectedModel}
        />
      </main>
      <Footer lang={lang} />
    </>
  );
}
