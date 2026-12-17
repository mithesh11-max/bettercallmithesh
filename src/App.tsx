import React from 'react';
import { MotionConfig } from 'framer-motion';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Work } from './components/Work';
import { Capabilities } from './components/Capabilities';
import { Process } from './components/Process';
import { Pricing } from './components/Pricing';
import { AmexoSection } from './components/AmexoSection';
import { Connect } from './components/Connect';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#101010] text-[#F5F3EE]">
        <CustomCursor />
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <Work />
          <Capabilities />
          <Process />
          <Pricing />
          <AmexoSection />
          <Connect />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
