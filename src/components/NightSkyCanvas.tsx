"use client";

import React, { useEffect, useRef } from "react";

interface NightSkyCanvasProps {
  enableFireworks?: boolean;
  intensity?: "subtle" | "celebration";
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

interface Rocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

const PALETTE = ["#e5c17b", "#f2c6cf", "#f8f5f0", "#d4af37", "#f7dce2"];

export default function NightSkyCanvas({
  enableFireworks = true,
  intensity = "celebration",
}: NightSkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(140, Math.floor((width * height) / 11000));
    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.4 + 0.3,
      alpha: Math.random() * 0.65 + 0.2,
      twinkleSpeed: Math.random() * 0.015 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }));

    const particles: Particle[] = [];
    const rockets: Rocket[] = [];

    const spawnRocket = () => {
      rockets.push({
        x: width * (0.15 + Math.random() * 0.7),
        y: height,
        vy: -(Math.random() * 3.5 + 6.5),
        targetY: height * (0.15 + Math.random() * 0.35),
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
      });
    };

    const explode = (x: number, y: number, baseColor: string) => {
      const count = intensity === "celebration" ? 48 : 26;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = Math.random() * 3.2 + 1.1;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.014 + 0.011,
          color: Math.random() > 0.3 ? baseColor : "#f8f5f0",
          size: Math.random() * 1.8 + 0.8,
        });
      }
    };

    let frameCount = 0;

    const render = () => {
      frameCount++;
      ctx.fillStyle = "rgba(18, 7, 17, 0.24)";
      ctx.fillRect(0, 0, width, height);

      // Draw stars
      for (const star of stars) {
        const twinkle = prefersReducedMotion
          ? star.alpha
          : star.alpha + Math.sin(frameCount * star.twinkleSpeed + star.phase) * 0.25;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 245, 240, ${Math.max(0.08, Math.min(0.95, twinkle))})`;
        ctx.fill();
      }

      if (enableFireworks && !prefersReducedMotion) {
        const spawnInterval = intensity === "celebration" ? 75 : 140;
        if (frameCount % spawnInterval === 0 || (frameCount === 20 && rockets.length === 0)) {
          spawnRocket();
        }

        // Update rockets
        for (let i = rockets.length - 1; i >= 0; i--) {
          const r = rockets[i];
          r.y += r.vy;
          r.vy += 0.05;

          ctx.beginPath();
          ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2);
          ctx.fillStyle = r.color;
          ctx.fill();

          if (r.y <= r.targetY || r.vy >= 0) {
            explode(r.x, r.y, r.color);
            rockets.splice(i, 1);
          }
        }

        // Update particles
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.035; // gentle gravity
          p.vx *= 0.985;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Initial clear
    ctx.fillStyle = "#120711";
    ctx.fillRect(0, 0, width, height);
    render();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [enableFireworks, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
