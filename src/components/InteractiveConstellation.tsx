"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

interface StarNode {
  id: string;
  x: number;
  y: number;
  label: string;
  wish: string;
}

const STARS: StarNode[] = [
  {
    id: "star-1",
    x: 16,
    y: 34,
    label: "Joy",
    wish: "May your mornings begin with quiet peace and your evenings end with a genuine smile.",
  },
  {
    id: "star-2",
    x: 30,
    y: 20,
    label: "Courage",
    wish: "May you step into every new opportunity with confidence in how capable you are.",
  },
  {
    id: "star-3",
    x: 46,
    y: 40,
    label: "Wonder",
    wish: "May 2027 surprise you with little moments that make you pause and appreciate life.",
  },
  {
    id: "star-4",
    x: 60,
    y: 22,
    label: "Warmth",
    wish: "May you always be surrounded by people who value your kindness and presence.",
  },
  {
    id: "star-5",
    x: 74,
    y: 48,
    label: "Growth",
    wish: "May every challenge this year turn into a stepping stone toward something greater.",
  },
  {
    id: "star-6",
    x: 86,
    y: 26,
    label: "Light",
    wish: "Even on cloudy days, may you never forget how brightly you shine.",
  },
];

export default function InteractiveConstellation() {
  const [activeStar, setActiveStar] = useState<StarNode>(STARS[0]);

  return (
    <section id="constellation" className="relative z-10 mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          Written in the Sky
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          Selina&apos;s Constellation
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm font-light text-[#b8b3aa]">
          Select any star in the constellation to reveal a wish for your year ahead.
        </p>
      </motion.div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070b1a]/80 p-4 sm:p-8 shadow-2xl">
        {/* Constellation SVG */}
        <div className="relative h-64 w-full sm:h-80">
          <svg
            viewBox="0 0 100 65"
            className="h-full w-full overflow-visible"
            aria-label="Interactive constellation of wishes"
          >
            {/* Connecting lines */}
            {STARS.slice(0, -1).map((star, idx) => {
              const next = STARS[idx + 1];
              return (
                <motion.line
                  key={`${star.id}-${next.id}`}
                  x1={star.x}
                  y1={star.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="rgba(229, 193, 123, 0.25)"
                  strokeWidth="0.3"
                  strokeDasharray="1.2 1.2"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: idx * 0.15 }}
                />
              );
            })}

            {/* Interactive Star Nodes */}
            {STARS.map((star) => {
              const isActive = activeStar.id === star.id;
              return (
                <g
                  key={star.id}
                  className="cursor-pointer"
                  onClick={() => setActiveStar(star)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Star ${star.label}: ${star.wish}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveStar(star);
                    }
                  }}
                >
                  {/* Halo */}
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={isActive ? 4.2 : 2.6}
                    fill={
                      isActive
                        ? "rgba(229, 193, 123, 0.2)"
                        : "rgba(242, 198, 207, 0.08)"
                    }
                    className="transition-all duration-300"
                  />
                  {/* Core star */}
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={isActive ? 1.5 : 1.0}
                    fill={isActive ? "#e5c17b" : "#f8f5f0"}
                    className="transition-all duration-300"
                  />
                  {/* Label */}
                  <text
                    x={star.x}
                    y={star.y + 5.5}
                    textAnchor="middle"
                    fill={isActive ? "#e5c17b" : "#b8b3aa"}
                    fontSize="2.6"
                    className="select-none tracking-widest uppercase"
                  >
                    {star.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Star Wish Card */}
        <div className="mt-4 border-t border-white/10 pt-6 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStar.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mx-auto max-w-xl"
            >
              <div className="mb-2 inline-flex items-center gap-1.5 text-xs tracking-[0.22em] text-[#e5c17b] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{activeStar.label}</span>
              </div>
              <p className="font-serif text-xl italic leading-relaxed text-[#f8f5f0] sm:text-2xl">
                &ldquo;{activeStar.wish}&rdquo;
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
