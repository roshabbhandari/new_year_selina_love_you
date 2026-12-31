"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import NightSkyCanvas from "@/components/NightSkyCanvas";
import OpeningExperience from "@/components/OpeningExperience";
import AmbientAudioToggle from "@/components/AmbientAudioToggle";
import SectionNav from "@/components/SectionNav";
import HeroSection from "@/components/HeroSection";
import PersonalLetter from "@/components/PersonalLetter";
import InteractiveConstellation from "@/components/InteractiveConstellation";
import BeautifulMoments from "@/components/BeautifulMoments";
import AdmirationSection from "@/components/AdmirationSection";
import WishesSection from "@/components/WishesSection";
import RandomWishGenerator from "@/components/RandomWishGenerator";
import WishLanterns from "@/components/WishLanterns";
import ThreeMysteryGifts from "@/components/ThreeMysteryGifts";
import InteractiveCalendar2027 from "@/components/InteractiveCalendar2027";
import InteractiveSurprise from "@/components/InteractiveSurprise";
import ClosingSection from "@/components/ClosingSection";

export default function Home() {
  const [entered, setEntered] = useState(false);

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setEntered(false), 350);
  };

  return (
    <div className="relative min-h-screen bg-[#120711] text-[#fdf6f9]">
      <NightSkyCanvas enableFireworks={entered} intensity="celebration" />

      <AnimatePresence>
        {!entered && (
          <OpeningExperience onEnter={() => setEntered(true)} />
        )}
      </AnimatePresence>

      {entered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <AmbientAudioToggle />
          <SectionNav />

          <main>
            <HeroSection />
            <PersonalLetter />
            <InteractiveConstellation />
            <BeautifulMoments />
            <AdmirationSection />
            <WishesSection />
            <RandomWishGenerator />
            <WishLanterns />
            <ThreeMysteryGifts />
            <InteractiveCalendar2027 />
            <InteractiveSurprise />
          </main>

          <ClosingSection onReplay={handleReplay} />
        </motion.div>
      )}
    </div>
  );
}
