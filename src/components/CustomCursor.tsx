import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useReducedMotion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [portalHost, setPortalHost] = useState<HTMLDivElement | null>(null);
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
    document.documentElement.classList.add('custom-cursor-active');
    document.body.classList.add('custom-cursor-active');

    // Dedicated portal host kept as the last child of <body> so our cursor always
    // paints above late-mounted overlays/widgets that also use z-index: 2147483647.
    const host = document.createElement('div');
    host.setAttribute('data-custom-cursor-host', 'true');
    host.style.cssText =
      'position:fixed;inset:0;pointer-events:none;z-index:2147483647;overflow:visible;';
    document.body.appendChild(host);
    setPortalHost(host);

    // Late <style> kept at the end of <head> so its high-specificity rules beat
    // third-party widget stylesheets (like Noupe's .jficc) injected after our bundle.
    const styleOverride = document.createElement('style');
    styleOverride.setAttribute('data-custom-cursor-override', 'true');
    styleOverride.textContent = `
      html.custom-cursor-active,
      html.custom-cursor-active *,
      html.custom-cursor-active *::before,
      html.custom-cursor-active *::after,
      body.custom-cursor-active,
      body.custom-cursor-active *,
      [id^="JotformAgent-"],
      [id^="JotformAgent-"] *,
      .jficc,
      .jficc *,
      .embedded-agent-container,
      .embedded-agent-container * {
        cursor: none !important;
      }
      html.custom-cursor-active iframe,
      body.custom-cursor-active iframe {
        cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 64 64' fill='none'%3E%3Cpath d='M11.8 7.8C9.1 6.7 6.5 9.3 7.6 12L25.6 56.2C26.7 58.9 30.6 58.8 31.6 56.1L37.4 40.9C38.0 39.4 39.2 38.2 40.7 37.6L55.9 31.8C58.6 30.8 58.7 26.9 56.0 25.8L11.8 7.8Z' transform='translate(2.4,3.0)' fill='%23C7241A'/%3E%3Cpath d='M11.8 7.8C9.1 6.7 6.5 9.3 7.6 12L25.6 56.2C26.7 58.9 30.6 58.8 31.6 56.1L37.4 40.9C38.0 39.4 39.2 38.2 40.7 37.6L55.9 31.8C58.6 30.8 58.7 26.9 56.0 25.8L11.8 7.8Z' fill='%23FF4B26'/%3E%3C/svg%3E") 4 3, auto !important;
      }
    `;
    document.head.appendChild(styleOverride);

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let visible = false;
    let insideIframe = false;
    let rafId = 0;

    const injectShadowCursorStyle = (root: ParentNode) => {
      root.querySelectorAll('*').forEach((node) => {
        const sr = (node as HTMLElement).shadowRoot;
        if (sr && !sr.querySelector('style[data-custom-cursor-hide]')) {
          const styleEl = document.createElement('style');
          styleEl.setAttribute('data-custom-cursor-hide', '1');
          styleEl.textContent = '*, *::before, *::after { cursor: none !important; }';
          sr.appendChild(styleEl);
          injectShadowCursorStyle(sr);
        }
      });
    };

    const ensureTopStacking = () => {
      if (document.body.lastElementChild !== host) {
        document.body.appendChild(host);
      }
      if (document.head.lastElementChild !== styleOverride) {
        document.head.appendChild(styleOverride);
      }
      injectShadowCursorStyle(document.body);
    };

    ensureTopStacking();
    const domObserver = new MutationObserver(ensureTopStacking);
    domObserver.observe(document.body, { childList: true, subtree: true });
    const headObserver = new MutationObserver(() => {
      if (document.head.lastElementChild !== styleOverride) {
        document.head.appendChild(styleOverride);
      }
    });
    headObserver.observe(document.head, { childList: true });

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (insideIframe) {
        insideIframe = false;
        curX = mouseX;
        curY = mouseY;
        if (cursorRef.current) {
          cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
        }
      }
      if (!visible) {
        visible = true;
        setIsVisible(true);
      }

      const target = e.target instanceof Element ? e.target : null;
      if (target) {
        const textHost = target.closest('[data-cursor-text]') as HTMLElement | null;
        const pointerHost = target.closest(
          'a, button, [role="button"], [data-cursor="pointer"], [id^="JotformAgent-"], .embedded-agent-container'
        );
        setCursorText(textHost?.getAttribute('data-cursor-text') || '');
        setIsPointer(Boolean(pointerHost || textHost));
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (target?.tagName === 'IFRAME') {
        insideIframe = true;
        visible = false;
        setIsVisible(false);
      }
    };

    const onMouseDown = () => setIsPressed(true);
    const onMouseUp = () => setIsPressed(false);
    const onMouseLeave = () => {
      visible = false;
      setIsVisible(false);
    };
    const onMouseEnter = () => {
      if (!insideIframe) {
        visible = true;
        setIsVisible(true);
      }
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

    window.addEventListener('mousemove', onMouseMove, { capture: true, passive: true });
    window.addEventListener('pointermove', onMouseMove, { capture: true, passive: true });
    window.addEventListener('mouseover', onMouseOver, { capture: true, passive: true });
    window.addEventListener('mousedown', onMouseDown, { capture: true, passive: true });
    window.addEventListener('mouseup', onMouseUp, { capture: true, passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      document.body.classList.remove('custom-cursor-active');
      domObserver.disconnect();
      headObserver.disconnect();
      styleOverride.remove();
      host.remove();
      setPortalHost(null);
      window.removeEventListener('mousemove', onMouseMove, { capture: true });
      window.removeEventListener('pointermove', onMouseMove, { capture: true });
      window.removeEventListener('mouseover', onMouseOver, { capture: true });
      window.removeEventListener('mousedown', onMouseDown, { capture: true });
      window.removeEventListener('mouseup', onMouseUp, { capture: true });
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (!enabled || !portalHost) return null;

  return createPortal(
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{ zIndex: 2147483647 }}
      className={`pointer-events-none fixed left-0 top-0 ${isVisible ? 'opacity-100' : 'opacity-0'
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
    </div>,
    portalHost
  );
};
