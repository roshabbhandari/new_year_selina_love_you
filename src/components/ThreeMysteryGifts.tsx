"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift, ImagePlus, Sparkles } from "lucide-react";

interface GiftItem {
  id: string;
  title: string;
  message: string;
  image: string | null;
  opened: boolean;
}

const INITIAL_GIFTS: GiftItem[] = [
  {
    id: "gift-1",
    title: "First Gift",
    message: "A quiet promise that 2027 holds brighter, kinder days for you.",
    image: null,
    opened: false,
  },
  {
    id: "gift-2",
    title: "Second Gift",
    message: "May every dream you've been holding onto find its moment to bloom.",
    image: null,
    opened: false,
  },
  {
    id: "gift-3",
    title: "Third Gift",
    message: "No matter where the year takes you, never forget how appreciated you are.",
    image: null,
    opened: false,
  },
];

export default function ThreeMysteryGifts() {
  const [gifts, setGifts] = useState<GiftItem[]>(INITIAL_GIFTS);
  const [activeUploadId, setActiveUploadId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const toggleGift = (id: string) => {
    setGifts((prev) =>
      prev.map((g) => (g.id === id ? { ...g, opened: !g.opened } : g))
    );
  };

  const updateMessage = (id: string, message: string) => {
    setGifts((prev) =>
      prev.map((g) => (g.id === id ? { ...g, message } : g))
    );
  };

  const triggerImageUpload = (id: string) => {
    setActiveUploadId(id);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeUploadId) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      if (result) {
        setGifts((prev) =>
          prev.map((g) => (g.id === activeUploadId ? { ...g, image: result } : g))
        );
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  return (
    <section id="gifts" className="relative z-10 mx-auto max-w-5xl px-6 py-24 sm:py-32">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-hidden="true"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8 }}
        className="mb-14 text-center"
      >
        <p className="text-[11px] font-medium tracking-[0.28em] text-[#e5c17b] uppercase">
          Unwrap
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          Three Mystery Gifts
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm font-light text-[#b8b3aa]">
          Tap each box to unwrap its message. You can also customize the note or attach a photo.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {gifts.map((gift, idx) => (
          <motion.div
            key={gift.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: idx * 0.1 }}
            className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#0b1021]/70 p-6 text-center shadow-xl"
          >
            <button
              type="button"
              onClick={() => toggleGift(gift.id)}
              aria-expanded={gift.opened}
              className="group relative flex h-36 w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-[#e5c17b]/25 bg-[#040711]/70 transition-all duration-500 hover:border-[#e5c17b]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17b]"
            >
              <motion.div
                animate={
                  gift.opened
                    ? idx === 0
                      ? { y: -12, scale: 0.9, opacity: 0.4 }
                      : idx === 1
                      ? { rotate: 18, scale: 0.85, opacity: 0.4 }
                      : { scale: 1.15, opacity: 0.4 }
                    : { y: 0, rotate: 0, scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-col items-center"
              >
                {gift.opened ? (
                  <Sparkles className="h-8 w-8 text-[#e5c17b]" />
                ) : (
                  <Gift className="h-9 w-9 text-[#e5c17b] transition-transform duration-300 group-hover:scale-110" />
                )}
                <span className="mt-3 text-xs tracking-[0.22em] text-[#b8b3aa] uppercase">
                  {gift.opened ? "Opened" : `${gift.title} • Click here`}
                </span>
              </motion.div>
            </button>

            <AnimatePresence>
              {gift.opened && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: 10 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0, y: 10 }}
                  transition={{ duration: 0.45 }}
                  className="mt-5 w-full overflow-hidden"
                >
                  {gift.image && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={gift.image}
                      alt={gift.title}
                      className="mb-4 h-36 w-full rounded-lg object-cover"
                    />
                  )}
                  <textarea
                    value={gift.message}
                    onChange={(e) => updateMessage(gift.id, e.target.value)}
                    rows={3}
                    aria-label={`Message for ${gift.title}`}
                    className="w-full resize-none rounded-lg border border-white/10 bg-[#040711]/50 p-3 text-center font-serif text-base italic text-[#f8f5f0]/90 focus:border-[#e5c17b]/40 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => triggerImageUpload(gift.id)}
                    className="mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-widest text-[#b8b3aa] uppercase transition-colors hover:text-[#e5c17b]"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    <span>{gift.image ? "Change Photo" : "Attach Photo"}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
