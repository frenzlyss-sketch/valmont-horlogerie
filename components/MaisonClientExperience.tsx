"use client";

import React, { useCallback, useState } from "react";
import AtelierCursor from "@/components/AtelierCursor";
import CinemaOpening from "@/components/CinemaOpening";
import Header from "@/components/Header";
import SlowMotionHero from "@/components/SlowMotionHero";
import Caliber3DChamber from "@/components/Caliber3DChamber";
import CollectionShowcase from "@/components/CollectionShowcase";
import CraftsmanshipChronicles from "@/components/CraftsmanshipChronicles";
import SalonConcierge from "@/components/SalonConcierge";
import Footer from "@/components/Footer";
import { TIMEPIECES } from "@/data/watches";

export default function MaisonClientExperience() {
  const [introDone, setIntroDone] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string>(
    TIMEPIECES[0].name
  );
  const [selectionEpoch, setSelectionEpoch] = useState<number>(0);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <>
      <AtelierCursor />
      <CinemaOpening onComplete={handleIntroComplete} />
      <Header />
      <main>
        <SlowMotionHero introDone={introDone} />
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
    </>
  );
}
