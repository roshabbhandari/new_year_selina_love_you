"use client";

import React from "react";
import { motion } from "framer-motion";
import { RotateCcw } from "lucide-react";

interface ClosingSectionProps {
  onReplay?: () => void;
}

export default function ClosingSection({ onReplay }: ClosingSectionProps) {
  return (
    <footer className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-6 pt-28 pb-14 text-center">
      {/* Subtle cinematic ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2c6cf]/[0.05] blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-2xl"
      >
        <h2 className="font-serif text-5xl font-medium tracking-tight text-[#f8f5f0] sm:text-7xl">
          Here&apos;s to <span className="italic text-[#e5c17b]">2027.</span>
        </h2>

        <p className="mt-6 text-base font-light tracking-wide text-[#b8b3aa] sm:text-xl">
          Stay happy. Stay amazing. Keep shining.
        </p>

        <div className="mt-14 font-serif text-xl italic leading-relaxed text-[#f8f5f0]/90 sm:text-2xl">
          <p>With warm wishes,</p>
          <p className="mt-1 text-[#f2c6cf]">Roshab</p>
        </div>

        {onReplay && (
          <button
            type="button"
            onClick={onReplay}
            className="mt-12 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b1021]/70 px-6 py-2.5 text-xs tracking-[0.22em] text-[#b8b3aa] uppercase transition-colors hover:border-[#e5c17b]/50 hover:text-[#e5c17b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17b]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Replay Experience</span>
          </button>
        )}
      </motion.div>

      <div className="relative z-10 mt-24 border-t border-white/10 pt-8 text-xs tracking-[0.25em] text-[#b8b3aa]/60 uppercase">
        Made with care • 2027
      </div>
    </footer>
  );
}
