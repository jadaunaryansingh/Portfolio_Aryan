"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

const sections = [
  { label: "Cover", page: 0 },
  { label: "About", page: 1 },
  { label: "Experience", page: 2 },
  { label: "Projects", page: 3 },
  { label: "SIH 2026", page: 4 },
  { label: "Research", page: 5 },
  { label: "Certifications", page: 6 },
  { label: "Skills", page: 7 },
  { label: "Git Dispatch", page: 8 },
  { label: "Blogs", page: 9 },
  { label: "Contact", page: 10 },
];

export default function Masthead({
  onNavigate,
  currentPage = 0,
}: {
  onNavigate?: (page: number) => void;
  currentPage?: number;
}) {
  const [dateStr, setDateStr] = useState("");

  useEffect(() => {
    const now = new Date();
    setDateStr(
      now.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    );
  }, []);

  return (
    <header className="w-full border-b-4 border-ink bg-cream/60">
      {/* Top meta ledger */}
      <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2 border-b border-ink text-[11px]">
        <span className="label-text text-ink-faded font-semibold">
          EST. MMXXIV · VOL. IV · COLLECTOR&apos;S EDITION
        </span>
        <span className="label-text text-ink font-bold hidden sm:inline">
          {dateStr || "SPECIAL EDITION"}
        </span>
        <span className="label-text text-gold font-bold">
          ★ AGRA &amp; MATHURA BUREAU · FREE READ ★
        </span>
      </div>

      {/* Main masthead nameplate */}
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-5 text-center relative">
        <div className="grid grid-cols-12 items-center gap-3">
          {/* Left Ear Box (Desktop) */}
          <div className="hidden lg:block col-span-2 border-2 border-ink p-2 bg-paper text-center">
            <p className="label-text text-[9px] text-gold font-bold tracking-widest">LIVE IMPACT</p>
            <p className="font-abril text-lg text-ink leading-tight mt-0.5">954 Users</p>
            <p className="label-text text-[9px] text-ink-faded">₹80K Funded · ₹50K Sold</p>
          </div>

          {/* Center Title */}
          <div className="col-span-12 lg:col-span-8">
            <div className="flex items-center gap-3 mb-1.5 justify-center">
              <div className="w-12 sm:w-20 h-px bg-ink" />
              <span className="label-text text-[10px] tracking-[0.22em] text-gold font-bold">
                ★ THE ENGINEERING BROADSHEET ★
              </span>
              <div className="w-12 sm:w-20 h-px bg-ink" />
            </div>

            <motion.h1
              className="masthead-title ink-bleed"
              style={{ fontSize: "clamp(2.3rem, 7vw, 5.4rem)", lineHeight: 0.98 }}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              The Developer Daily
            </motion.h1>

            <p className="font-playfair italic text-xs sm:text-sm text-ink-faded mt-1.5">
              &ldquo;All The Code That&apos;s Fit To Print&rdquo; — Full-Stack · Flutter · Agentic AI
            </p>
          </div>

          {/* Right Ear Box (Desktop) */}
          <div className="hidden lg:block col-span-2 border-2 border-ink p-2 bg-ink text-paper text-center">
            <p className="label-text text-[9px] text-gold font-bold tracking-widest">RECOGNITION</p>
            <p className="font-abril text-lg text-paper leading-tight mt-0.5">1 / 480</p>
            <p className="label-text text-[9px] text-paper/80">SIH 2026 Winner · 4× MS</p>
          </div>
        </div>
      </div>

      {/* Navigation bar */}
      <nav className="border-t-2 border-b border-ink bg-paper/90">
        <div className="max-w-7xl mx-auto flex overflow-x-auto md:justify-center whitespace-nowrap scrollbar-none px-2">
          {sections.map((section, i) => {
            const active = currentPage === section.page;
            return (
              <span key={section.label} className="flex items-center shrink-0">
                <button
                  onClick={() => onNavigate?.(section.page)}
                  className={`relative label-text text-[11px] font-bold px-3.5 py-2.5 transition-colors duration-200 cursor-pointer ${
                    active
                      ? "bg-ink text-paper"
                      : "text-ink hover:bg-ink hover:text-paper"
                  }`}
                  id={`nav-${section.label.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  {section.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
                  )}
                </button>
                {i < sections.length - 1 && (
                  <span className="text-ink/25 text-xs select-none">|</span>
                )}
              </span>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
