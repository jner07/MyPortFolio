import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Splash } from './components/Splash';
import { AnimatedBackground } from './components/AnimatedBackground';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { ScrollProgress } from './components/ScrollProgress';
import { PrintableResume } from './components/PrintableResume';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Prevent scrolling while loading
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [loading]);

  return (
    <div className="min-h-screen bg-[#020205] text-white selection:bg-emerald-500 selection:text-black">
      <AnimatePresence mode="wait">
        {loading && <Splash onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <ScrollProgress />
          <AnimatedBackground />
          <Navbar />
          <main>
            <Hero />
            <Experience />
            <Projects />
            <Skills />
            <Achievements />
            <Education />
          </main>
          <Footer />
          <PrintableResume />
        </motion.div>
      )}
    </div>
  );
}
