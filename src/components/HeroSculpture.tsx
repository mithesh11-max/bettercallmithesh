import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Pointer-reactive orbital drawing rendered on a lightweight 2D canvas.
 * Hairline ink orbits + two vermilion accents on the warm-paper hero —
 * architectural, quiet, and never competing with the headline.
 * Pauses off-screen, caps DPR at 1.75 and renders a single static frame for
 * users who prefer reduced motion.
 */
export const HeroSculpture: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 0;
    let visible = true;

    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
      pointer.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;

      const isDesktop = width >= 768;
      const cx = width * (isDesktop ? 0.73 : 0.62);
      const cy = height * (isDesktop ? 0.46 : 0.28);
      const baseRadius = Math.min(width, height) * (isDesktop ? 0.34 : 0.32);
      const quiet = isDesktop ? 1 : 0.78;

      const tiltX = (pointer.x - 0.5) * 0.42;
      const tiltY = (pointer.y - 0.5) * 0.3;

      // Warm radial bloom — barely-there, keeps the paper feeling lit.
      const glow = ctx.createRadialGradient(cx, cy, baseRadius * 0.04, cx, cy, baseRadius * 1.55);
      glow.addColorStop(0, `rgba(255, 75, 38, ${0.11 * quiet})`);
      glow.addColorStop(0.5, `rgba(255, 75, 38, ${0.03 * quiet})`);
      glow.addColorStop(1, 'rgba(255, 75, 38, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.55, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting tick ring — an editorial measuring dial.
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.05 + tiltX * 0.12);
      const dialRadius = baseRadius * 1.32;
      const tickCount = 72;
      for (let i = 0; i < tickCount; i++) {
        const angle = (i / tickCount) * Math.PI * 2;
        const major = i % 6 === 0;
        const inner = dialRadius - (major ? 9 : 4);
        ctx.beginPath();
        ctx.moveTo(Math.cos(angle) * inner, Math.sin(angle) * inner);
        ctx.lineTo(Math.cos(angle) * dialRadius, Math.sin(angle) * dialRadius);
        ctx.strokeStyle = `rgba(17, 16, 14, ${(major ? 0.26 : 0.12) * quiet})`;
        ctx.lineWidth = major ? 1.3 : 1;
        ctx.stroke();
      }
      ctx.restore();

      // Concentric orbital ellipses.
      const ringCount = 16;
      for (let i = 0; i < ringCount; i++) {
        const progress = i / (ringCount - 1);
        const radius = baseRadius * (0.38 + progress * 0.86);
        const phase = time * 0.32 + i * 0.22;

        const rx = radius * (0.94 + Math.sin(phase) * 0.07);
        const ry = radius * (0.56 + Math.cos(phase * 0.8) * 0.14);
        const rotation =
          -0.42 + progress * 0.5 + tiltX * (0.35 + progress * 0.45) + Math.sin(phase * 0.5) * 0.1;
        const isAccentRing = i === 5 || i === 11;

        ctx.save();
        ctx.translate(
          cx + (pointer.x - 0.5) * (26 * progress),
          cy + (pointer.y - 0.5) * (26 * progress)
        );
        ctx.rotate(rotation + tiltY * 0.26);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);

        if (isAccentRing) {
          ctx.strokeStyle = `rgba(255, 75, 38, ${0.72 * quiet})`;
          ctx.lineWidth = 1.4;
        } else {
          const alpha = (0.06 + (1 - progress) * 0.1) * quiet;
          ctx.strokeStyle = `rgba(17, 16, 14, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();

        if (isAccentRing) {
          const nodeAngle = time * (i === 5 ? 0.6 : -0.42) + i;
          const nx = Math.cos(nodeAngle) * rx;
          const ny = Math.sin(nodeAngle) * ry;

          ctx.fillStyle = '#FF4B26';
          ctx.beginPath();
          ctx.arc(nx, ny, 3.4, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(255, 75, 38, 0.28)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(nx, ny, 9, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.restore();
      }

      // Focal punctuation + registration crosshair.
      ctx.save();
      ctx.strokeStyle = `rgba(17, 16, 14, ${0.12 * quiet})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - baseRadius * 1.14, cy);
      ctx.lineTo(cx + baseRadius * 1.14, cy);
      ctx.moveTo(cx, cy - baseRadius * 1.14);
      ctx.lineTo(cx, cy + baseRadius * 1.14);
      ctx.stroke();

      ctx.fillStyle = '#FF4B26';
      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(17, 16, 14, ${0.32 * quiet})`;
      ctx.beginPath();
      ctx.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      if (visible && !document.hidden) {
        time += 0.012;
        drawFrame();
      }
      rafId = requestAnimationFrame(animate);
    };

    const onVisibility = () => {
      if (prefersReducedMotion) drawFrame();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      const observer = new IntersectionObserver(
        (entries) => {
          visible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0 }
      );
      observer.observe(canvas);
      rafId = requestAnimationFrame(animate);
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('visibilitychange', onVisibility);
        observer.disconnect();
        cancelAnimationFrame(rafId);
      };
    }

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
};
