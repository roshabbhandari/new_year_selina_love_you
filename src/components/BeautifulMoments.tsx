"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ImagePlus, Maximize2, Volume2, VolumeX, X } from "lucide-react";

interface MomentItem {
  id: string;
  src: string | null;
  mediaType: "image" | "video";
  caption: string;
  date: string;
  tilt: string;
}

const INITIAL_SLOTS: MomentItem[] = [
  {
    id: "slot-1",
    src: "/moments/photo-1.jpeg",
    mediaType: "image",
    caption: "Your effortless grace",
    date: "June 2026",
    tilt: "sm:-rotate-2",
  },
  {
    id: "slot-2",
    src: "/moments/photo-2.jpeg",
    mediaType: "image",
    caption: "That unforgettable smile",
    date: "June 2026",
    tilt: "sm:rotate-1",
  },
  {
    id: "slot-3",
    src: "/moments/video-1.mp4",
    mediaType: "video",
    caption: "Pure radiance",
    date: "June 2026",
    tilt: "sm:-rotate-1",
  },
  {
    id: "slot-4",
    src: "/moments/video-2.mp4",
    mediaType: "video",
    caption: "Moments that stay",
    date: "June 2026",
    tilt: "sm:rotate-2",
  },
];

export default function BeautifulMoments() {
  const [moments, setMoments] = useState<MomentItem[]>(INITIAL_SLOTS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [unmutedIds, setUnmutedIds] = useState<Record<string, boolean>>({});
  const [activeUploadId, setActiveUploadId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedMoment = moments.find((m) => m.id === selectedId) || null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedId(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const triggerUpload = (id: string) => {
    setActiveUploadId(id);
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !activeUploadId) return;

    const isVideo = file.type.startsWith("video/");
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : null;
      if (result) {
        setMoments((prev) =>
          prev.map((m) =>
            m.id === activeUploadId
              ? { ...m, src: result, mediaType: isVideo ? "video" : "image" }
              : m
          )
        );
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const updateField = (id: string, field: "caption" | "date", value: string) => {
    setMoments((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  return (
    <section id="moments" className="relative z-10 mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,video/*"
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
          Memory Scrapbook
        </p>
        <h2 className="mt-3 font-serif text-4xl font-medium text-[#f8f5f0] sm:text-5xl">
          Beautiful Moments
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm font-light text-[#b8b3aa]">
          Click any frame to view full-screen, or personalize the captions and dates.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {moments.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: idx * 0.08 }}
            className={`group flex flex-col rounded-xl border border-white/10 bg-[#0b1021]/90 p-3.5 pb-5 shadow-2xl transition-all duration-500 hover:rotate-0 hover:border-[#e5c17b]/40 ${item.tilt}`}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#040711]">
              {item.src ? (
                <>
                  {item.mediaType === "video" ? (
                    <video
                      src={item.src}
                      autoPlay
                      muted={!unmutedIds[item.id]}
                      loop
                      playsInline
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.src}
                      alt={item.caption || "Uploaded memory"}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center gap-3 bg-[#040711]/55 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {item.mediaType === "video" && (
                      <button
                        type="button"
                        onClick={() =>
                          setUnmutedIds((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        aria-label={unmutedIds[item.id] ? "Mute video" : "Unmute video"}
                        className="rounded-full border border-white/25 bg-[#040711]/80 p-2.5 text-[#f8f5f0] transition-colors hover:border-[#e5c17b] hover:text-[#e5c17b]"
                      >
                        {unmutedIds[item.id] ? (
                          <Volume2 className="h-4 w-4 text-[#e5c17b]" />
                        ) : (
                          <VolumeX className="h-4 w-4" />
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-label="View full screen"
                      className="rounded-full border border-white/25 bg-[#040711]/80 p-2.5 text-[#f8f5f0] transition-colors hover:border-[#e5c17b] hover:text-[#e5c17b]"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerUpload(item.id)}
                      aria-label="Replace media"
                      className="rounded-full border border-white/25 bg-[#040711]/80 p-2.5 text-[#f8f5f0] transition-colors hover:border-[#e5c17b] hover:text-[#e5c17b]"
                    >
                      <ImagePlus className="h-4 w-4" />
                    </button>
                  </div>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => triggerUpload(item.id)}
                  className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center transition-colors hover:bg-[#e5c17b]/[0.04]"
                >
                  <div className="rounded-full border border-[#e5c17b]/25 bg-[#e5c17b]/5 p-3.5 text-[#e5c17b]/80 transition-transform duration-300 group-hover:scale-110">
                    <ImagePlus className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-medium tracking-widest text-[#b8b3aa] uppercase">
                    Add Photo / Video
                  </span>
                </button>
              )}
            </div>

            {/* Polaroid Caption & Date */}
            <div className="mt-4 space-y-1.5 px-1">
              <input
                type="text"
                value={item.caption}
                onChange={(e) => updateField(item.id, "caption", e.target.value)}
                placeholder="Add a caption..."
                aria-label={`Caption for ${item.id}`}
                className="w-full border-b border-transparent bg-transparent text-center font-serif text-base italic text-[#f8f5f0]/90 transition-colors focus:border-[#e5c17b]/40 focus:outline-none"
              />
              <div className="flex items-center justify-center gap-1.5 text-[#b8b3aa]/70">
                <Calendar className="h-3 w-3" />
                <input
                  type="text"
                  value={item.date}
                  onChange={(e) => updateField(item.id, "date", e.target.value)}
                  placeholder="Date"
                  aria-label={`Date for ${item.id}`}
                  className="w-24 bg-transparent text-center text-[11px] tracking-widest uppercase focus:text-[#e5c17b] focus:outline-none"
                />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Full-screen Lightbox */}
      <AnimatePresence>
        {selectedMoment && selectedMoment.src && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#040711]/95 p-6 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close full-screen view"
              className="absolute top-6 right-6 rounded-full border border-white/15 p-2.5 text-[#f8f5f0] transition-colors hover:border-[#e5c17b] hover:text-[#e5c17b]"
            >
              <X className="h-5 w-5" />
            </button>

            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-4xl flex-col items-center"
            >
              {selectedMoment.mediaType === "video" ? (
                <video
                  src={selectedMoment.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[75vh] w-auto rounded-lg object-contain shadow-2xl"
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={selectedMoment.src}
                  alt={selectedMoment.caption}
                  className="max-h-[75vh] w-auto rounded-lg object-contain shadow-2xl"
                />
              )}
              <div className="mt-4 text-center">
                {selectedMoment.caption && (
                  <p className="font-serif text-xl italic text-[#f8f5f0]/90">
                    {selectedMoment.caption}
                  </p>
                )}
                {selectedMoment.date && (
                  <p className="mt-1 text-xs tracking-[0.2em] text-[#e5c17b]/80 uppercase">
                    {selectedMoment.date}
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
