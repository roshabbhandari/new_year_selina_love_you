"use client";

import React from "react";
import { motion } from "framer-motion";

const WISHES = [
  "More reasons to smile.",
  "New adventures and opportunities.",
  "Success in everything you work towards.",
  "Peace on difficult days.",
  "Genuine happiness.",
  "Beautiful memories.",
  "Dreams becoming reality.",
];

export default function WishesSection() {
  return (
    <section id="wishes" className="relative z-10 mx-auto max-w-3xl px-6 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          For 2027
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          Things I Wish For You
        </h2>
      </motion.div>

      <ul className="divide-y divide-white/10 border-y border-white/10">
        {WISHES.map((wish, index) => (
          <motion.li
            key={wish}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: index * 0.06 }}
            className="group flex items-baseline gap-6 py-6 transition-colors hover:bg-white/[0.02] sm:px-4"
          >
            <span className="font-serif text-sm italic text-[#e5c17b]/70 transition-colors group-hover:text-[#e5c17b]">
              0{index + 1}
            </span>
            <span className="font-serif text-2xl font-normal text-[#f8f5f0]/90 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-[#f8f5f0] sm:text-3xl">
              {wish}
            </span>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
