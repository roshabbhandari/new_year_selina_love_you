"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles } from "lucide-react";

interface Lantern {
  id: number;
  text: string;
  xOffset: number;
}

export default function WishLanterns() {
  const [input, setInput] = useState("");
  const [lanterns, setLanterns] = useState<Lantern[]>([]);

  const handleRelease = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const newLantern: Lantern = {
      id: Date.now(),
      text: trimmed,
      xOffset: (Math.random() - 0.5) * 180,
    };

    setLanterns((prev) => [...prev, newLantern]);
    setInput("");
  };

  return (
    <section
      id="lanterns"
      className="relative z-10 mx-auto max-w-3xl overflow-hidden px-6 py-24 text-center sm:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-10"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          Make a Wish
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          Release a 2027 Lantern
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm font-light text-[#b8b3aa]">
          Write a wish or dream for 2027 and send it into the night sky.
        </p>
      </motion.div>

      <form
        onSubmit={handleRelease}
        className="mx-auto flex max-w-lg flex-col gap-3 sm:flex-row"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write your 2027 wish, Selina..."
          maxLength={120}
          aria-label="Write your 2027 wish"
          className="flex-1 rounded-full border border-white/15 bg-[#0b1021]/80 px-5 py-3.5 text-sm text-[#f8f5f0] placeholder:text-[#b8b3aa]/60 focus:border-[#e5c17b]/60 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e5c17b]/50 bg-[#e5c17b]/15 px-6 py-3.5 text-xs font-medium tracking-[0.2em] text-[#e5c17b] uppercase transition-colors hover:bg-[#e5c17b]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17b]"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Release</span>
        </button>
      </form>

      {/* Floating Lanterns Stage */}
      <div className="relative mt-10 min-h-[120px]">
        <AnimatePresence>
          {lanterns.map((lantern) => (
            <motion.div
              key={lantern.id}
              initial={{ opacity: 0, y: 40, x: 0, scale: 0.85 }}
              animate={{
                opacity: [0, 1, 1, 0],
                y: -260,
                x: lantern.xOffset,
                scale: [0.85, 1, 0.9],
              }}
              transition={{ duration: 5.5, ease: "easeOut" }}
              className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
              <div className="flex h-12 w-9 items-center justify-center rounded-t-xl rounded-b-md border border-[#e5c17b]/60 bg-gradient-to-b from-[#e5c17b]/40 to-[#f2c6cf]/20 shadow-[0_0_24px_rgba(229,193,123,0.45)]">
                <Sparkles className="h-3.5 w-3.5 text-[#f8f5f0]" />
              </div>
              <span className="mt-2 max-w-[200px] truncate rounded-full bg-[#040711]/70 px-3 py-1 font-serif text-xs italic text-[#e5c17b]">
                {lantern.text}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>

        {lanterns.length > 0 && (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {lanterns.map((l) => (
              <span
                key={l.id}
                className="rounded-full border border-[#e5c17b]/25 bg-[#0b1021]/60 px-3.5 py-1 font-serif text-xs italic text-[#f8f5f0]/80"
              >
                &ldquo;{l.text}&rdquo;
              </span>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
