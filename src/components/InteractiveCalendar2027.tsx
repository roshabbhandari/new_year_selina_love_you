"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const SPECIAL_WISHES: Record<string, string> = {
  "2027-01-01": "Happy New Year, Selina! May this first day set the tone for a year full of joy.",
  "2027-02-14": "Wishing you warmth, kindness, and reasons to smile today.",
  "2027-06-01": "Halfway through the year—may you be proud of how far you've come.",
  "2027-12-31": "Here's to everything you lived, learned, and loved in 2027.",
};

const DAILY_WISHES = [
  "May today bring you a quiet moment of peace.",
  "Wishing you gentle progress and an easy smile today.",
  "May something unexpectedly good find its way to you today.",
  "Take a breath—you are doing better than you think.",
  "May today be kind to your heart and bright for your mind.",
  "Wishing you clarity, warmth, and small joys today.",
];

export default function InteractiveCalendar2027() {
  const [month, setMonth] = useState(0); // 0 = Jan 2027
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const daysInMonth = new Date(2027, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(2027, month, 1).getDay();

  const dateKey = `2027-${String(month + 1).padStart(2, "0")}-${String(selectedDay).padStart(2, "0")}`;
  const wish =
    SPECIAL_WISHES[dateKey] ||
    DAILY_WISHES[(month * 31 + selectedDay) % DAILY_WISHES.length];

  return (
    <section id="calendar" className="relative z-10 mx-auto max-w-4xl px-6 py-24 sm:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          365 Days Ahead
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          Your 2027 Calendar
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm font-light text-[#b8b3aa]">
          Select any date in 2027 to read a wish written for that day.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 rounded-2xl border border-white/10 bg-[#0b1021]/75 p-6 sm:p-10 md:grid-cols-5 shadow-2xl">
        {/* Calendar Grid */}
        <div className="md:col-span-3">
          <div className="mb-6 flex items-center justify-between">
            <button
              type="button"
              onClick={() => {
                setMonth((m) => (m === 0 ? 11 : m - 1));
                setSelectedDay(1);
              }}
              aria-label="Previous month"
              className="rounded-full border border-white/10 p-2 text-[#b8b3aa] transition-colors hover:border-[#e5c17b]/40 hover:text-[#e5c17b]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <h3 className="font-serif text-2xl font-medium text-[#f8f5f0]">
              {MONTHS[month]} <span className="text-[#e5c17b]">2027</span>
            </h3>
            <button
              type="button"
              onClick={() => {
                setMonth((m) => (m === 11 ? 0 : m + 1));
                setSelectedDay(1);
              }}
              aria-label="Next month"
              className="rounded-full border border-white/10 p-2 text-[#b8b3aa] transition-colors hover:border-[#e5c17b]/40 hover:text-[#e5c17b]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[11px] tracking-widest text-[#b8b3aa]/70 uppercase">
            {WEEKDAYS.map((d) => (
              <div key={d} className="py-2">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: firstDayOfWeek }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
              const isSelected = day === selectedDay;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`flex h-9 w-full items-center justify-center rounded-lg text-sm transition-colors ${
                    isSelected
                      ? "bg-[#e5c17b] font-medium text-[#040711]"
                      : "text-[#f8f5f0]/80 hover:bg-white/10"
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Date Wish */}
        <div className="flex flex-col justify-center border-t border-white/10 pt-6 md:col-span-2 md:border-t-0 md:border-l md:pt-0 md:pl-8">
          <p className="text-xs tracking-[0.22em] text-[#e5c17b] uppercase">
            {MONTHS[month]} {selectedDay}, 2027
          </p>
          <AnimatePresence mode="wait">
            <motion.p
              key={dateKey}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-4 font-serif text-xl italic leading-relaxed text-[#f8f5f0]/95"
            >
              &ldquo;{wish}&rdquo;
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
