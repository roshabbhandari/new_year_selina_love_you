"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

const ENCOURAGING_WISHES = [
  "May 2027 bring you calm mornings, fulfilling days, and peaceful nights.",
  "You deserve every good thing that is quietly making its way to you.",
  "May your hard work bloom into something you are deeply proud of.",
  "Here's to unexpected laughter, gentle moments, and new beginnings.",
  "Never underestimate how much light you bring into the world just by being you.",
  "May this year give you the courage to chase what makes your heart feel alive.",
  "Wishing you a year where your worries feel smaller and your joys feel endless.",
];

export default function RandomWishGenerator() {
  const [index, setIndex] = useState(0);

  const handleGenerate = () => {
    setIndex((prev) => {
      let next = Math.floor(Math.random() * ENCOURAGING_WISHES.length);
      if (next === prev) next = (prev + 1) % ENCOURAGING_WISHES.length;
      return next;
    });
  };

  return (
    <section className="relative z-10 mx-auto max-w-2xl px-6 py-20 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="rounded-2xl border border-[#e5c17b]/20 bg-[#0b1021]/60 p-8 sm:p-12"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          A Little Spark
        </p>
        <h3 className="mt-2 font-serif text-3xl font-medium text-[#f8f5f0]">
          Draw a Wish for 2027
        </h3>

        <div className="my-8 flex min-h-[5.5rem] items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={index}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="font-serif text-xl italic leading-relaxed text-[#f2c6cf] sm:text-2xl"
            >
              &ldquo;{ENCOURAGING_WISHES[index]}&rdquo;
            </motion.p>
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={handleGenerate}
          className="inline-flex items-center gap-2.5 rounded-full border border-[#e5c17b]/40 bg-[#e5c17b]/10 px-6 py-3 text-xs font-medium tracking-[0.2em] text-[#e5c17b] uppercase transition-colors hover:bg-[#e5c17b]/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17b]"
        >
          <Sparkles className="h-4 w-4" />
          <span>Reveal Another Wish</span>
        </button>
      </motion.div>
    </section>
  );
}
