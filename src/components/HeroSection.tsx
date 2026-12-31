"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isNewYear: boolean;
}

function getTimeUntil2027(): TimeLeft {
  const target = new Date("2027-01-01T00:00:00").getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isNewYear: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isNewYear: false,
  };
}

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeUntil2027());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeUntil2027());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center"
    >
      {/* Subtle atmospheric moonlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e5c17b]/[0.05] blur-[110px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-w-3xl"
      >
        <p className="mb-5 text-xs font-medium tracking-[0.3em] text-[#e5c17b] uppercase">
          A New Beginning • 2027
        </p>

        <h1 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight text-[#f8f5f0] sm:text-7xl md:text-8xl">
          Happy New Year,{" "}
          <span className="italic text-[#f2c6cf]">Selina.</span>
        </h1>

        <p className="mx-auto mt-8 max-w-2xl text-base font-light leading-relaxed text-[#b8b3aa] sm:text-xl">
          May 2027 bring you beautiful moments, unexpected happiness, endless
          opportunities and everything your heart has been hoping for.
        </p>

        {/* Live 2027 Countdown or Celebration State */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-14"
        >
          {timeLeft.isNewYear ? (
            <div className="inline-flex items-center gap-3 rounded-full border border-[#e5c17b]/30 bg-[#0b1021]/60 px-7 py-3 text-sm tracking-[0.2em] text-[#e5c17b] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#e5c17b] animate-pulse" />
              Welcome to 2027
            </div>
          ) : (
            <div
              aria-label="Countdown to 2027"
              className="inline-grid grid-cols-4 gap-4 sm:gap-8 rounded-2xl border border-white/10 bg-[#0b1021]/50 px-6 py-5 sm:px-10 sm:py-6"
            >
              {[
                { label: "Days", value: pad(timeLeft.days) },
                { label: "Hours", value: pad(timeLeft.hours) },
                { label: "Minutes", value: pad(timeLeft.minutes) },
                { label: "Seconds", value: pad(timeLeft.seconds) },
              ].map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <span className="font-serif text-3xl font-medium text-[#f8f5f0] sm:text-4xl">
                    {item.value}
                  </span>
                  <span className="mt-1 text-[10px] tracking-[0.22em] text-[#b8b3aa] uppercase">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>

      <motion.a
        href="#letter"
        aria-label="Scroll to personal letter"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#b8b3aa]/70 transition-colors hover:text-[#e5c17b]"
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </motion.a>
    </section>
  );
}
