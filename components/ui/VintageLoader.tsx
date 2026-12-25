"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function VintageLoader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  const steps = [
    "Inking the broadsheet plates...",
    "Typesetting latest 2026 dispatches...",
    "Binding flagship editions...",
    "The Developer Daily is off the press.",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 280);
          return 100;
        }
        return prev + 4;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    setStep(Math.floor((progress / 100) * (steps.length - 1)));
  }, [progress, steps.length]);

  return (
    <motion.div
      className="loading-screen grain-overlay px-4"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.45 }}
    >
      <div className="max-w-md w-full border-2 border-gold/50 p-8 text-center relative">
        {/* Corner brass marks */}
        <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-gold" />
        <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-gold" />
        <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-gold" />
        <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-gold" />

        <p className="label-text text-[10px] tracking-[0.25em] text-gold mb-3">
          ★ COLLECTOR&apos;S EDITION · VOL. IV ★
        </p>

        <motion.h1
          className="text-paper ink-bleed mb-2"
          style={{
            fontFamily: "'Abril Fatface', cursive",
            fontSize: "clamp(1.8rem, 5vw, 3rem)",
            letterSpacing: "0.06em",
            lineHeight: 1.05,
          }}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          The Developer Daily
        </motion.h1>

        <p className="font-playfair italic text-xs text-paper/70 mb-6">
          Aryan Singh Jadaun · Full-Stack &amp; Flutter Engineer
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-paper/15 h-1.5 mb-3 overflow-hidden border border-gold/30">
          <motion.div
            className="h-full bg-gold"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-[10px] label-text text-gold/90">
          <AnimatePresence mode="wait">
            <motion.span
              key={step}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >
              {steps[step]}
            </motion.span>
          </AnimatePresence>
          <span className="font-mono font-bold">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
}
