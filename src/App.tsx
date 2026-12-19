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
import { Footer } from './components/Footer';
import { Preloader } from './components/Preloader';

export const App: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  // Reduced-motion visitors skip the loader entirely and get instant content.
  const [loaderVisible, setLoaderVisible] = useState(!prefersReducedMotion);
  const [introDone, setIntroDone] = useState(Boolean(prefersReducedMotion));

  useEffect(() => {
    if (prefersReducedMotion) {
      setLoaderVisible(false);
      setIntroDone(true);
    }
  }, [prefersReducedMotion]);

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

        {loaderVisible && !prefersReducedMotion ? (
          <Preloader onReveal={handlePreloaderReveal} onComplete={handlePreloaderComplete} />
        ) : null}

        <CustomCursor />
        <Navbar introDone={introDone} />

        <main id="main-content" tabIndex={-1} className="outline-none">
          <Hero introDone={introDone} />
          <About />
          <Work />
          <Capabilities />
          <Process />
          <Pricing />
          <AmexoSection />
          <Connect />
        </main>

        <Footer />
        <AmexoLauncher ready={introDone} />
      </div>
    </MotionConfig>
  );
};

export default App;
