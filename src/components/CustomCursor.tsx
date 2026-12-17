import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState<string>('');
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (target) {
        const textHost = target.closest('[data-cursor-text]') as HTMLElement | null;
        const pointerHost = target.closest('a, button, [data-cursor="pointer"]');
        setCursorText(textHost?.getAttribute('data-cursor-text') || '');
        setIsPointer(Boolean(pointerHost || textHost));
      }
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9999] rounded-full bg-[#FF4B26] transition-opacity duration-200 ${
          isVisible && !cursorText ? 'opacity-100' : 'opacity-0'
        } ${isPointer ? 'h-2 w-2' : 'h-2.5 w-2.5'}`}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${
          cursorText
            ? 'h-20 w-20 bg-[#FF4B26] text-[#FFFFFF] border border-[#FF4B26] shadow-lg'
            : isPointer
              ? 'h-11 w-11 border border-[#FF4B26]/80 bg-[#FF4B26]/10'
              : 'h-8 w-8 border border-[#B8B8B2]/45 bg-transparent'
        }`}
      >
        {cursorText && (
          <span className="font-mono-meta text-[10px] font-medium tracking-[0.12em] uppercase text-center px-1">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
};
