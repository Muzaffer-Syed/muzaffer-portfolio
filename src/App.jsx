import React, { Suspense, lazy, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollProgress from "./components/ScrollProgress";
import BackgroundField from "./components/BackgroundField";
import ParticleBackground from "./components/ParticleBackground";
import NoiseTexture from "./components/NoiseTexture";
import CursorSpotlight from "./components/CursorSpotlight";
import SmoothScrollProvider from "./components/SmoothScrollProvider";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";

// Below-the-fold sections are code-split so the first paint stays light.
const Timeline = lazy(() => import("./components/Timeline"));
const Stats = lazy(() => import("./components/Stats"));
const Skills = lazy(() => import("./components/Skills"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

const pageVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <LoadingScreen onComplete={() => setLoading(false)} />

      <AnimatePresence>
        {!loading && (
          <motion.div
            key="app"
            initial="hidden"
            animate="show"
            variants={pageVariants}
            className="relative min-h-screen font-sans text-white antialiased selection:bg-cyan-500/30"
          >
            <SmoothScrollProvider>
              <ScrollProgress />
              <BackgroundField />
              <ParticleBackground />
              <NoiseTexture />
              <CursorSpotlight />
              <Navbar />

              <main>
                <Hero />
                <About />
                <Suspense fallback={null}>
                  <Timeline />
                  <Stats />
                  <Skills />
                  <Projects />
                  <Contact />
                </Suspense>
              </main>

              <Suspense fallback={null}>
                <Footer />
              </Suspense>
            </SmoothScrollProvider>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
