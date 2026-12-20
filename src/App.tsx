import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Capabilities } from './components/Capabilities';
import { Process } from './components/Process';
import { Pricing } from './components/Pricing';
import { AmexoSection } from './components/AmexoSection';
import { AmexoLauncher } from './components/AmexoLauncher';
import { Connect } from './components/Connect';
import { PopularSearches } from './components/PopularSearches';
import { ServiceLandingPage } from './components/ServiceLandingPage';
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';
import { SEO_PAGE_MAP } from './data/seoPages';
import { applySeoHead } from './lib/seoHead';

function normalizeSlug(pathname: string): string {
  return pathname.replace(/^\/+|\/+$/g, '');
}

export const App: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const activeSlug = normalizeSlug(pathname);
  const activeSeoPage = activeSlug ? SEO_PAGE_MAP[activeSlug] : undefined;
  const isHomeRoute = !activeSeoPage;

  // Skip preloader when reduced motion is preferred or when landing directly on an SEO service page.
  const skipLoader = Boolean(prefersReducedMotion || !isHomeRoute);
  const [loaderVisible, setLoaderVisible] = useState(!skipLoader);
  const [introDone, setIntroDone] = useState(skipLoader);

  useEffect(() => {
    if (prefersReducedMotion) {
      setLoaderVisible(false);
      setIntroDone(true);
    }
  }, [prefersReducedMotion]);

  useEffect(() => {
    applySeoHead(activeSeoPage);
  }, [activeSeoPage]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
      setLoaderVisible(false);
      setIntroDone(true);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (target: string) => {
      const [rawPath, hash] = target.split('#');
      const nextPath = rawPath || '/';
      const currentNorm = window.location.pathname.replace(/\/+$/, '') || '/';
      const targetNorm = nextPath.replace(/\/+$/, '') || '/';

      if (currentNorm !== targetNorm) {
        window.history.pushState({}, '', hash ? `${targetNorm}#${hash}` : targetNorm);
        setPathname(targetNorm);
        setLoaderVisible(false);
        setIntroDone(true);
      }

      if (hash) {
        window.setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({
              behavior: prefersReducedMotion ? 'auto' : 'smooth',
              block: 'start',
            });
          }
        }, currentNorm !== targetNorm ? 80 : 0);
      } else {
        window.scrollTo({
          top: 0,
          behavior: currentNorm !== targetNorm || prefersReducedMotion ? 'auto' : 'smooth',
        });
      }
    },
    [prefersReducedMotion]
  );

  const handlePreloaderReveal = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setLoaderVisible(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[250] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-[11px] focus:font-semibold focus:tracking-[0.12em] focus:text-paper focus:uppercase"
        >
          Skip to content
        </a>

        {loaderVisible && !skipLoader ? (
          <Preloader onReveal={handlePreloaderReveal} onComplete={handlePreloaderComplete} />
        ) : null}

        <CustomCursor />
        <Navbar introDone={introDone} onNavigate={navigate} />

        <main id="main-content" tabIndex={-1} className="outline-none">
          {activeSeoPage ? (
            <ServiceLandingPage page={activeSeoPage} onNavigate={navigate} />
          ) : (
            <>
              <Hero introDone={introDone} />
              <About />
              <Work />
              <Capabilities />
              <Process />
              <Pricing />
              <AmexoSection />
              <Connect />
              <PopularSearches onNavigate={navigate} />
            </>
          )}
        </main>

        <Footer onNavigate={navigate} />
        <AmexoLauncher ready={introDone} />
      </div>
    </MotionConfig>
  );
};

export default App;
