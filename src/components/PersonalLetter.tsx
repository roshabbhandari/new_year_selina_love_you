"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Pencil, Play, RotateCcw } from "lucide-react";

const DEFAULT_LETTER = `Another year is beginning, and I just wanted to take a moment to wish you something special.

I hope this year gives you countless reasons to smile, moments worth remembering, dreams worth chasing and happiness in the little things.

Whatever this year brings, I genuinely hope it brings out the best in you.

Keep being yourself, keep growing and never stop believing in the beautiful things ahead.

Happy New Year, Selina.`;

const STORAGE_KEY = "selina-2027-letter";

export default function PersonalLetter() {
  const [letter, setLetter] = useState(DEFAULT_LETTER);
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(DEFAULT_LETTER);
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setLetter(saved);
        setDraft(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const paragraphs = letter.split("\n\n");

  useEffect(() => {
    if (!hasStarted || isEditing) return;
    setVisibleParagraphs(1);
    const timers: ReturnType<typeof setTimeout>[] = [];

    paragraphs.forEach((_, idx) => {
      if (idx === 0) return;
      const t = setTimeout(() => {
        setVisibleParagraphs((prev) => Math.max(prev, idx + 1));
      }, idx * 950);
      timers.push(t);
    });

    return () => timers.forEach(clearTimeout);
  }, [hasStarted, replayKey, isEditing, paragraphs.length]);

  const handleReplay = () => {
    setVisibleParagraphs(0);
    setHasStarted(true);
    setReplayKey((k) => k + 1);
  };

  const handleSave = () => {
    const trimmed = draft.trim() || DEFAULT_LETTER;
    setLetter(trimmed);
    setIsEditing(false);
    setVisibleParagraphs(trimmed.split("\n\n").length);
    try {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
  };

  const handleReset = () => {
    setDraft(DEFAULT_LETTER);
    setLetter(DEFAULT_LETTER);
    setIsEditing(false);
    setVisibleParagraphs(DEFAULT_LETTER.split("\n\n").length);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const allRevealed = visibleParagraphs >= paragraphs.length;

  return (
    <section id="letter" className="relative z-10 mx-auto max-w-3xl px-6 py-28 sm:py-36">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        onViewportEnter={() => {
          if (!hasStarted) setHasStarted(true);
        }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="letter-surface relative rounded-2xl border border-[#e5c17b]/20 p-8 sm:p-14"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
              Personal Note
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#f8f5f0] sm:text-4xl">
              A Little Message For You
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {!isEditing && (
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay letter writing animation"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#b8b3aa] transition-colors hover:border-[#e5c17b]/40 hover:text-[#e5c17b]"
              >
                <Play className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Replay</span>
              </button>
            )}

            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset to original message"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-[#b8b3aa] transition-colors hover:border-white/30 hover:text-[#f8f5f0]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e5c17b]/50 bg-[#e5c17b]/15 px-3.5 py-1.5 text-xs font-medium text-[#e5c17b] transition-colors hover:bg-[#e5c17b]/25"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>Save</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDraft(letter);
                  setIsEditing(true);
                }}
                aria-label="Edit personal message"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#b8b3aa] transition-colors hover:border-[#e5c17b]/40 hover:text-[#e5c17b]"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Edit</span>
              </button>
            )}
          </div>
        </div>

        {isEditing ? (
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={11}
            aria-label="Edit letter content"
            className="w-full resize-y rounded-xl border border-white/15 bg-[#040711]/60 p-4 font-serif text-lg italic leading-relaxed text-[#f8f5f0] focus:border-[#e5c17b]/60 focus:outline-none"
          />
        ) : (
          <div key={replayKey}>
            <div
              style={{ fontFamily: "var(--font-serif-letter), Georgia, serif" }}
              className="space-y-5 text-lg italic leading-[1.85] text-[#f8f5f0]/90 sm:text-xl"
            >
              {paragraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    idx < visibleParagraphs
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.85, ease: "easeOut" }}
                  className="whitespace-pre-line"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Handwritten SVG Signature */}
            <div className="mt-10 flex flex-col items-end">
              <svg
                viewBox="0 0 180 54"
                className="h-12 w-40 text-[#e5c17b]"
                fill="none"
                aria-label="Handwritten signature Roshab"
              >
                <motion.path
                  d="M14 40 C16 18, 22 10, 26 38 C28 24, 38 14, 42 28 C44 36, 32 36, 30 30 C36 28, 48 26, 54 32 C58 36, 66 26, 72 30 C76 33, 82 22, 86 34 C90 22, 98 16, 102 34 C106 26, 114 26, 118 33 C122 24, 132 14, 134 36 C138 28, 148 26, 156 32"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    allRevealed
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                />
              </svg>
              <motion.span
                initial={{ opacity: 0 }}
                animate={allRevealed ? { opacity: 0.7 } : { opacity: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="mt-1 text-xs tracking-[0.22em] text-[#b8b3aa] uppercase"
              >
                Roshab
              </motion.span>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
