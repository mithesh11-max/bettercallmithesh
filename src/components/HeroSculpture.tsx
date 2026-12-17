import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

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

    const pointer = {
      x: 0.5,
      y: 0.5,
      targetX: 0.5,
      targetY: 0.5,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || window.innerWidth;
      height = rect.height || window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onPointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
      pointer.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      const isDesktop = width >= 768;
      const cx = isDesktop ? width * 0.74 : width * 0.5;
      const cy = isDesktop ? height * 0.48 : height * 0.34;
      const baseRadius = Math.min(width, height) * (isDesktop ? 0.32 : 0.36);

      const tiltX = (pointer.x - 0.5) * 0.45;
      const tiltY = (pointer.y - 0.5) * 0.35;

      // Subtle architectural radial glow
      const glow = ctx.createRadialGradient(cx, cy, baseRadius * 0.05, cx, cy, baseRadius * 1.45);
      glow.addColorStop(0, 'rgba(255, 75, 38, 0.14)');
      glow.addColorStop(0.55, 'rgba(255, 75, 38, 0.03)');
      glow.addColorStop(1, 'rgba(16, 16, 16, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Kinetic concentric sculptural rings (editorial architectural geometry)
      const ringCount = 14;
      for (let i = 0; i < ringCount; i++) {
        const progress = i / (ringCount - 1);
        const radius = baseRadius * (0.34 + progress * 0.85);
        const phase = time * 0.38 + i * 0.24;

        const rx = radius * (0.92 + Math.sin(phase) * 0.08);
        const ry = radius * (0.58 + Math.cos(phase * 0.8) * 0.16);
        const rotation = -0.38 + tiltX * (0.4 + progress * 0.5) + Math.sin(phase * 0.5) * 0.12;

        ctx.save();
        ctx.translate(
          cx + (pointer.x - 0.5) * (24 * progress),
          cy + (pointer.y - 0.5) * (24 * progress)
        );
        ctx.rotate(rotation + tiltY * 0.25);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);

        if (i === 4 || i === 10) {
          ctx.strokeStyle = 'rgba(255, 75, 38, 0.58)';
          ctx.lineWidth = 1.25;
        } else {
          const alpha = 0.08 + (1 - progress) * 0.14;
          ctx.strokeStyle = `rgba(184, 184, 178, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
        }
        ctx.stroke();

        // Orbiting anchor nodes on the two accent rings
        if (i === 4 || i === 10) {
          const nodeAngle = time * (i === 4 ? 0.65 : -0.45) + i;
          const nx = Math.cos(nodeAngle) * rx;
          const ny = Math.sin(nodeAngle) * ry;
          ctx.fillStyle = '#FF4B26';
          ctx.beginPath();
          ctx.arc(nx, ny, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      // Precision crosshair / editorial axis line
      ctx.save();
      ctx.strokeStyle = 'rgba(184, 184, 178, 0.11)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - baseRadius * 1.25, cy);
      ctx.lineTo(cx + baseRadius * 1.25, cy);
      ctx.moveTo(cx, cy - baseRadius * 1.15);
      ctx.lineTo(cx, cy + baseRadius * 1.15);
      ctx.stroke();
      ctx.restore();
    };

    if (prefersReducedMotion) {
      drawFrame();
      return () => {
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', onPointerMove);
      };
    }

    const animate = () => {
      time += 0.014;
      drawFrame();
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onPointerMove);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
};
