import "./App.css";
import { lazy, Suspense, useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { useTranslation } from "react-i18next";

import { Navbar } from "./components/Navbar";
import { startTracking } from "./scene/scrollStore";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

// Three.js se descarga aparte: el texto del portfolio aparece sin esperar al motor 3D.
const MemoryCardScene = lazy(() => import("./scene/MemoryCardScene"));

function App() {
  const { i18n } = useTranslation();

  // Scroll y mouse viven fuera de React: la escena los lee en cada frame sin provocar renders.
  useEffect(() => startTracking(), []);

  useEffect(() => {
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={null}>
        <MemoryCardScene />
      </Suspense>

      <div id="content">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
