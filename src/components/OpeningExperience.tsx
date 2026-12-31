"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface OpeningExperienceProps {
  onEnter: () => void;
}

export default function OpeningExperience({ onEnter }: OpeningExperienceProps) {
  const [step, setStep] = useState<1 | 2>(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStep(2);
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#120711] px-6 text-center"
    >
      {/* Subtle moonlight radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(244,151,182,0.14),transparent_60%)]"
      />

      <div className="relative z-10 max-w-xl">
        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.p
              key="prelude"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="font-serif text-2xl italic tracking-wide text-[#e5c17b]/90 sm:text-3xl"
            >
              Before the year begins...
            </motion.p>
          ) : (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.1 }}
              className="flex flex-col items-center"
            >
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-5xl font-medium tracking-tight text-[#f8f5f0] sm:text-6xl md:text-7xl"
              >
                Hey, Selina.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-md text-base font-light leading-relaxed text-[#b8b3aa] sm:text-lg"
              >
                There&apos;s something I wanted to say before we step into another year.
              </motion.p>

              <motion.button
                type="button"
                onClick={onEnter}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="group mt-10 inline-flex items-center gap-3 rounded-full border border-[#e5c17b]/40 bg-[#0b1021]/80 px-8 py-4 text-sm font-medium tracking-widest text-[#f8f5f0] uppercase transition-colors hover:border-[#e5c17b] hover:bg-[#e5c17b]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17b]"
              >
                <Sparkles className="h-4 w-4 text-[#e5c17b] transition-transform duration-500 group-hover:rotate-12" />
                <span>Open Your New Year Surprise</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
