"use client";

import { useEffect, useRef } from "react";

export function HeroAurora() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const { width: w, height: h } = canvas;
      ctx.clearRect(0, 0, w, h);

      const x1 = w * (0.24 + Math.sin(t * 0.4) * 0.05);
      const y1 = h * (0.28 + Math.cos(t * 0.35) * 0.06);
      const g1 = ctx.createRadialGradient(x1, y1, 20, x1, y1, Math.max(w, h) * 0.45);
      g1.addColorStop(0, "rgba(11, 87, 208, 0.14)");
      g1.addColorStop(1, "rgba(11, 87, 208, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const x2 = w * (0.76 + Math.cos(t * 0.32) * 0.05);
      const y2 = h * (0.62 + Math.sin(t * 0.45) * 0.05);
      const g2 = ctx.createRadialGradient(x2, y2, 20, x2, y2, Math.max(w, h) * 0.42);
      g2.addColorStop(0, "rgba(21, 122, 61, 0.12)");
      g2.addColorStop(1, "rgba(21, 122, 61, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      if (!reduceMotion) {
        t += 0.012;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="aurora-canvas" aria-hidden="true" />;
}
