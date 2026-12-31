"use client";

import React from "react";
import { motion } from "framer-motion";

const ADMIRATIONS = [
  {
    title: "Your Warmth",
    text: "You have a rare way of making every room feel softer, kinder, and brighter just by being there.",
  },
  {
    title: "Your Smile",
    text: "One genuine smile from you has a quiet magic that turns an ordinary moment into something unforgettable.",
  },
  {
    title: "Your Grace",
    text: "The poise, kindness, and strength you carry every day make you truly one of a kind, Selina.",
  },
];

export default function AdmirationSection() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          In Praise Of You
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          What Makes You Unforgettable
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {ADMIRATIONS.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="rounded-2xl border border-[#e5c17b]/20 bg-[#0b1021]/65 p-8 text-center shadow-xl"
          >
            <h3 className="font-serif text-2xl italic text-[#f2c6cf]">
              {item.title}
            </h3>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#b8b3aa]">
              {item.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
