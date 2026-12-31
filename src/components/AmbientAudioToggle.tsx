"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

const LOOP_DURATION = 180; // 3-minute ambient cycle

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export default function AmbientAudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [elapsed, setElapsed] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsed((prev) => (prev + 1) % LOOP_DURATION);
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying]);

  useEffect(() => {
    if (audioCtxRef.current && masterGainRef.current && isPlaying) {
      masterGainRef.current.gain.setTargetAtTime(
        Math.max(0.0001, volume * 0.5),
        audioCtxRef.current.currentTime,
        0.1
      );
    }
  }, [volume, isPlaying]);

  const toggleAudio = () => {
    if (!isPlaying) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      if (!audioCtxRef.current) {
        const ctx = new AudioCtx();
        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
        masterGain.connect(ctx.destination);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(520, ctx.currentTime);
        filter.connect(masterGain);

        const freqs = [146.83, 220.0, 369.99, 329.63];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          osc.type = idx % 2 === 0 ? "sine" : "triangle";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          oscGain.gain.setValueAtTime(0.08 / freqs.length, ctx.currentTime);
          osc.connect(oscGain);
          oscGain.connect(filter);
          osc.start();
        });

        audioCtxRef.current = ctx;
        masterGainRef.current = masterGain;
      }

      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume();
      }
      if (masterGainRef.current) {
        masterGainRef.current.gain.exponentialRampToValueAtTime(
          Math.max(0.001, volume * 0.5),
          audioCtxRef.current.currentTime + 1.0
        );
      }
      setIsPlaying(true);
    } else {
      if (audioCtxRef.current && masterGainRef.current) {
        masterGainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.5
        );
      }
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed top-5 right-5 z-40 flex flex-col items-end gap-2">
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#0b1021]/85 px-3 py-1.5 backdrop-blur-md">
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isPlaying ? "Pause ambient music" : "Play ambient music"}
          className="inline-flex items-center gap-2 text-xs tracking-widest text-[#f8f5f0] uppercase transition-colors hover:text-[#e5c17b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e5c17b]"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 text-[#e5c17b]" />
          ) : (
            <Play className="h-3.5 w-3.5 text-[#b8b3aa]" />
          )}
          <span className="hidden sm:inline">
            {isPlaying ? "Playing" : "Music"}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-label="Toggle audio controls"
          className="ml-1 rounded-full p-1 text-[#b8b3aa] transition-colors hover:text-[#e5c17b]"
        >
          {volume === 0 || !isPlaying ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#e5c17b]" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="w-56 rounded-2xl border border-white/15 bg-[#0b1021]/95 p-4 shadow-2xl backdrop-blur-md">
          <div className="mb-2 flex items-center justify-between text-[11px] text-[#b8b3aa]">
            <span>Midnight Ambient</span>
            <span>
              {formatTime(elapsed)} / {formatTime(LOOP_DURATION)}
            </span>
          </div>

          {/* Progress bar */}
          <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-[#e5c17b] transition-all duration-500"
              style={{ width: `${(elapsed / LOOP_DURATION) * 100}%` }}
            />
          </div>

          {/* Volume */}
          <label className="flex items-center gap-2 text-[11px] text-[#b8b3aa]">
            <span>Vol</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              aria-label="Audio volume"
              className="h-1 w-full cursor-pointer accent-[#e5c17b]"
            />
          </label>
        </div>
      )}
    </div>
  );
}
