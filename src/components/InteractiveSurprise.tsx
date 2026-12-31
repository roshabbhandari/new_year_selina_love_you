"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw, Sparkles } from "lucide-react";

const ENVELOPE_MESSAGES = [
  "Whatever 2027 holds, I hope it treats you beautifully.",
  "You are stronger, kinder, and more capable than you sometimes realize.",
  "On days that feel heavy, remember that brighter mornings are already on their way.",
  "Take a deep breath, Selina. You deserve all the peace and happiness in the world.",
];

const GOLDEN_PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: (Math.random() - 0.5) * 260,
  y: -(Math.random() * 140 + 40),
  size: Math.random() * 5 + 3,
  delay: Math.random() * 0.25,
}));

export default function InteractiveSurprise() {
  const [isOpen, setIsOpen] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  const cycleMessage = () => {
    setMsgIndex((prev) => (prev + 1) % ENVELOPE_MESSAGES.length);
  };

  return (
    <section
      id="surprise"
      className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 py-28 text-center sm:py-36"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="mb-14"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          Open When You Need Happiness
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          One Last Little Surprise
        </h2>
      </motion.div>

      <div className="relative flex flex-col items-center">
        {/* Golden particles on open */}
        <AnimatePresence>
          {isOpen &&
            GOLDEN_PARTICLES.map((p) => (
              <motion.span
                key={p.id}
                aria-hidden="true"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
                animate={{
                  opacity: [0, 1, 0],
                  x: p.x,
                  y: p.y,
                  scale: [0.4, 1.2, 0.2],
                }}
                transition={{
                  duration: 1.8,
                  delay: p.delay,
                  ease: "easeOut",
                }}
                style={{ width: p.size, height: p.size }}
                className="pointer-events-none absolute top-1/2 left-1/2 rounded-full bg-[#e5c17b] shadow-[0_0_10px_#e5c17b]"
              />
            ))}
        </AnimatePresence>

        {/* Envelope */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close surprise envelope" : "Open surprise envelope"}
          className="group relative flex h-52 w-72 cursor-pointer items-center justify-center rounded-xl border border-[#e5c17b]/35 bg-[#0b1021] shadow-2xl transition-transform duration-300 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17b] sm:h-60 sm:w-84"
        >
          {/* Envelope flap */}
          <div
            className="pointer-events-none absolute top-0 left-0 h-1/2 w-full origin-top border-b border-[#e5c17b]/25 bg-[#121933] transition-transform duration-700 ease-out"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              transform: isOpen ? "rotateX(180deg)" : "rotateX(0deg)",
            }}
          />

          {/* Wax-style seal */}
          <div
            className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#e5c17b]/60 bg-[#040711] text-[#e5c17b] shadow-lg transition-all duration-500 ${
              isOpen ? "scale-75 opacity-0" : "scale-100 opacity-100"
            }`}
          >
            <Sparkles className="h-5 w-5" />
          </div>

          {!isOpen && (
            <span className="absolute bottom-4 text-[11px] tracking-[0.22em] text-[#b8b3aa] uppercase transition-colors group-hover:text-[#e5c17b]">
              Tap to open
            </span>
          )}
        </button>

        {/* Revealed Message */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 max-w-lg rounded-2xl border border-[#e5c17b]/30 bg-[#0b1021]/90 p-8 shadow-2xl"
            >
              <AnimatePresence mode="wait">
                <motion.p
                  key={msgIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.35 }}
                  className="font-serif text-2xl italic leading-relaxed text-[#f8f5f0] sm:text-3xl"
                >
                  &ldquo;{ENVELOPE_MESSAGES[msgIndex]}&rdquo;
                </motion.p>
              </AnimatePresence>

              <button
                type="button"
                onClick={cycleMessage}
                className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.2em] text-[#e5c17b]/80 uppercase transition-colors hover:text-[#e5c17b]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Another Note</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
