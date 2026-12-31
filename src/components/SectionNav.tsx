"use client";

import React from "react";

const SECTIONS = [
  { id: "hero", label: "2027" },
  { id: "letter", label: "Letter" },
  { id: "constellation", label: "Stars" },
  { id: "moments", label: "Moments" },
  { id: "wishes", label: "Wishes" },
  { id: "lanterns", label: "Lanterns" },
  { id: "gifts", label: "Gifts" },
  { id: "calendar", label: "Calendar" },
  { id: "surprise", label: "Surprise" },
];

export default function SectionNav() {
  return (
    <nav
      aria-label="Section navigation"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 lg:flex"
    >
      {SECTIONS.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className="group flex items-center gap-2.5 text-[10px] tracking-[0.2em] text-[#b8b3aa]/60 uppercase transition-colors hover:text-[#e5c17b]"
        >
          <span className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            {s.label}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-white/25 transition-all duration-200 group-hover:scale-150 group-hover:bg-[#e5c17b]" />
        </a>
      ))}
    </nav>
  );
}
