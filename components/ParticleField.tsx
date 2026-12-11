"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

type Dust = {
  x: number;
  y: number;
  radius: number;
  phase: number;
  speed: number;
  hue: number;
};

type MarkParticle = {
  x: number;
  y: number;
  radius: number;
  color: string;
  alpha: number;
  phase: number;
};

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1000, y: -1000 };
    let width = 0;
    let height = 0;
    let ratio = 1;
    let frame = 0;
    let scrollY = window.scrollY;
    let dust: Dust[] = [];
    let markParticles: MarkParticle[] = [];
    let time = 0;

    const mark = new Image();
    mark.src = "/logo.png";
    mark.onload = () => {
      const sampleSize = 220;
      const buffer = document.createElement("canvas");
      buffer.width = sampleSize;
      buffer.height = sampleSize;
      const bufferContext = buffer.getContext("2d", { willReadFrequently: true });
      if (!bufferContext) return;
      bufferContext.drawImage(mark, 0, 0, sampleSize, sampleSize);
      const pixels = bufferContext.getImageData(0, 0, sampleSize, sampleSize).data;
      const particles: MarkParticle[] = [];

      for (let y = 0; y < sampleSize; y += 2) {
        for (let x = 0; x < sampleSize; x += 2) {
          const index = (y * sampleSize + x) * 4;
          const alpha = pixels[index + 3] / 255;
          if (alpha < 0.42) continue;
          particles.push({
            x: x / sampleSize - 0.5,
            y: y / sampleSize - 0.5,
            radius: 0.5 + Math.random() * 1.3,
            color: `${pixels[index]},${pixels[index + 1]},${pixels[index + 2]}`,
            alpha,
            phase: Math.random() * Math.PI * 2,
          });
        }
      }

      markParticles = particles;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(1500, Math.max(480, Math.round((width * height) / 650)));
      dust = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.15 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.16 + 0.025,
        hue: index % 13 === 0 ? 82 : index % 7 === 0 ? 194 : 188,
      }));
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const drawFingerprint = (alpha: number) => {
      const mobile = width < 900;
      const cx = width * (mobile ? 0.5 : 0.72);
      const cy = height * (mobile ? 0.2 : 0.48);
      const scale = Math.min(width, height) * (mobile ? 0.42 : 0.54);

      context.save();
      context.globalAlpha = alpha;
      context.globalCompositeOperation = "screen";

      markParticles.forEach((particle) => {
        const x = cx + particle.x * scale + Math.sin(time * 2 + particle.phase) * 1.2;
        const y = cy + particle.y * scale + Math.cos(time * 1.7 + particle.phase) * 1.2;
        const twinkle = 0.72 + Math.sin(time * 3.4 + particle.phase) * 0.22;
        context.fillStyle = `rgba(${particle.color},${particle.alpha * twinkle})`;
        context.beginPath();
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();
      });

      context.restore();
    };

    const render = () => {
      context.clearRect(0, 0, width, height);
      time += motionQuery.matches ? 0 : 0.007;

      const heroFade = Math.max(0, Math.min(1, 1 - scrollY / Math.max(height * 1.25, 1)));
      const focusX = width * (width < 900 ? 0.5 : 0.62);
      const focusY = height * 0.72;

      dust.forEach((particle, index) => {
        const drift = motionQuery.matches ? 0 : time * particle.speed;
        const x = particle.x + Math.sin(drift + particle.phase) * 4;
        const y = ((particle.y + drift * 18 + height) % height) - 10;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const influence = distance < 115 ? (1 - distance / 115) * 0.045 : 0;
        const shiftX = distance < 115 ? (dx / (distance || 1)) * influence * 25 : 0;
        const shiftY = distance < 115 ? (dy / (distance || 1)) * influence * 25 : 0;
        const focal = Math.exp(-(((x - focusX) / (width * 0.42)) ** 2 + ((y - focusY) / (height * 0.45)) ** 2));
        const twinkle = 0.28 + (Math.sin(time * 2 + particle.phase) + 1) * 0.22;
        const alpha = twinkle * (0.4 + focal * 0.58);

        context.fillStyle = `hsla(${particle.hue}, 70%, ${index % 13 === 0 ? 62 : 58}%, ${alpha})`;
        context.beginPath();
        context.arc(x + shiftX, y + shiftY, particle.radius + focal * 0.35, 0, Math.PI * 2);
        context.fill();

        if (index < 90 && focal > 0.42) {
          context.strokeStyle = `rgba(79,192,200,${focal * 0.045})`;
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(x + Math.sin(particle.phase) * 24, y + Math.cos(particle.phase) * 24);
          context.stroke();
        }
      });

      if (pathname === "/" && heroFade > 0.015) drawFingerprint(heroFade);
      frame = window.requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  return <canvas aria-hidden="true" className="particle-field" ref={canvasRef} />;
}
