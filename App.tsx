
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Discography from './components/Discography';
import Podcast from './components/Podcast';
import Education from './components/Education';
import BoredomBuddy from './components/BoredomBuddy';
import RecordHolder from './components/RecordHolder';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Preloader from './components/Preloader';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // Simulated loading for the pre-loader animation
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#0A0A0A] min-h-screen selection:bg-[#C5A059] selection:text-[#0A0A0A]">
      <AnimatePresence>
        {loading ? (
          <Preloader key="preloader" />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Header />
            <main>
              <Hero />
              <Stats />
              <Discography />
              <Podcast />
              <Education />
              <BoredomBuddy />
              <RecordHolder />
              <CTA />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
