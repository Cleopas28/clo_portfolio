"use client";

import { useEffect, useRef } from "react";

export function ArtisticBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const drawOrb = (
      x: number,
      y: number,
      radius: number,
      color: string,
      opacity: number
    ) => {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(
        0,
        `${color}${Math.floor(opacity * 255)
          .toString(16)
          .padStart(2, "0")}`
      );
      gradient.addColorStop(
        0.5,
        `${color}${Math.floor(opacity * 0.5 * 255)
          .toString(16)
          .padStart(2, "0")}`
      );
      gradient.addColorStop(1, "transparent");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Warm amber orb (primary)
      const orb1X = canvas.width * 0.7 + Math.sin(time * 0.0003) * 100;
      const orb1Y = canvas.height * 0.3 + Math.cos(time * 0.0004) * 80;
      drawOrb(orb1X, orb1Y, 400, "#e8a855", 0.08);

      // Rose/pink orb (accent)
      const orb2X = canvas.width * 0.2 + Math.cos(time * 0.0005) * 120;
      const orb2Y = canvas.height * 0.7 + Math.sin(time * 0.0003) * 100;
      drawOrb(orb2X, orb2Y, 350, "#d66b8a", 0.06);

      // Subtle purple orb
      const orb3X = canvas.width * 0.5 + Math.sin(time * 0.0004) * 80;
      const orb3Y = canvas.height * 0.5 + Math.cos(time * 0.0005) * 60;
      drawOrb(orb3X, orb3Y, 500, "#8855aa", 0.04);

      time += 16;
      animationId = requestAnimationFrame(animate);
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  );
}
