"use client";
import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import { Background } from "./components/Background";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Statement } from "./components/Statement";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Stack } from "./components/Stack";
import { Contact } from "./components/Contact";

export default function Page() {
  const [ready, setReady] = useState(false);
  useSmoothScroll(ready);
  return (
    <MotionConfig reducedMotion="user">
      <Background />
      <AnimatePresence>{!ready && <Preloader key="pre" done={setReady} />}</AnimatePresence>
      <Cursor />
      <Header />
      <main className="relative z-10">
        <Hero ready={ready} />
        <Marquee />
        <Statement />
        <About />
        <Projects />
        <Stack />
        <Contact />
      </main>
    </MotionConfig>
  );
}
