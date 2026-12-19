import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [cursorText, setCursorText] = useState<string>('');
  const [isPointer, setIsPointer] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!mq.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        setIsVisible(true);
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        const textHost = target.closest('[data-cursor-text]') as HTMLElement | null;
        const pointerHost = target.closest('a, button, [data-cursor="pointer"]');
        setCursorText(textHost?.getAttribute('data-cursor-text') || '');
        setIsPointer(Boolean(pointerHost || textHost));
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      visible = false;
      setIsVisible(false);
    };
    const onMouseEnter = () => {
      visible = true;
      setIsVisible(true);
    };

    const tick = () => {
      // Snappy lerp so clicking feels immediate while remaining silky smooth
      curX += (mouseX - curX) * 0.45;
      curY += (mouseY - curY) * 0.45;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[9999] transition-opacity duration-150 ${isVisible ? 'opacity-100' : 'opacity-0'
        }`}
    >
      {/* Extruded Rounded Arrow Cursor */}
      <div
        className={`relative origin-top-left transition-transform duration-150 ease-out ${isPressed ? 'scale-90' : isPointer ? 'scale-110' : 'scale-100'
          }`}
        style={{
          marginLeft: '-3px',
          marginTop: '-3px',
          filter: 'drop-shadow(0 4px 10px rgba(0, 0, 0, 0.24))',
        }}
      >
        <svg
          width="28"
          height="28"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Extruded lower-right 3D bevel edge */}
          <path
            d="M11.8 7.8C9.1 6.7 6.5 9.3 7.6 12L25.6 56.2C26.7 58.9 30.6 58.8 31.6 56.1L37.4 40.9C38.0 39.4 39.2 38.2 40.7 37.6L55.9 31.8C58.6 30.8 58.7 26.9 56.0 25.8L11.8 7.8Z"
            transform="translate(2.4, 3.0)"
            fill="#C7241A"
          />
          {/* Primary vibrant top face */}
          <path
            d="M11.8 7.8C9.1 6.7 6.5 9.3 7.6 12L25.6 56.2C26.7 58.9 30.6 58.8 31.6 56.1L37.4 40.9C38.0 39.4 39.2 38.2 40.7 37.6L55.9 31.8C58.6 30.8 58.7 26.9 56.0 25.8L11.8 7.8Z"
            fill="#FF4B26"
          />
        </svg>

        {/* Contextual Action Label Pill */}
        {cursorText && (
          <div className="absolute left-6 top-5 whitespace-nowrap rounded-full bg-[#101010] border border-[#FF4B26] px-2.5 py-1 font-mono-meta text-[9px] font-semibold tracking-[0.12em] text-[#FFFFFF] uppercase shadow-md">
            {cursorText}
          </div>
        )}
      </div>
    </div>
  );
};
