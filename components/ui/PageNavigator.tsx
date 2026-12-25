"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface PageNavigatorProps {
  currentPage: number;
  totalPages: number;
  onNavigate: (page: number) => void;
  pageNames?: string[];
}

const defaultPageNames = [
  "Front Cover",
  "About Me",
  "Experience",
  "Projects",
  "SIH Hackathon 2026",
  "Research Paper",
  "Certifications",
  "Skills",
  "Git Dispatch",
  "Blogs",
  "Contact",
];

export default function PageNavigator({
  currentPage,
  totalPages,
  onNavigate,
  pageNames = defaultPageNames,
}: PageNavigatorProps) {
  const [showMenu, setShowMenu] = useState(false);
  const progress = ((currentPage + 1) / totalPages) * 100;

  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col items-start gap-2 no-swipe">
      {/* Page directory drawer */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            className="bg-cream border-2 border-ink shadow-[6px_6px_0_#141210] mb-1 w-64 overflow-hidden"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-ink text-paper px-3 py-2 flex items-center justify-between border-b border-gold/50">
              <span className="label-text text-[10px] font-bold tracking-widest text-gold">
                ★ EDITION DIRECTORY
              </span>
              <button
                onClick={() => setShowMenu(false)}
                className="label-text text-[10px] text-paper/70 hover:text-paper cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto">
              {pageNames.map((name, i) => {
                const isActive = currentPage === i;
                return (
                  <button
                    key={i}
                    id={`page-nav-${i}`}
                    onClick={() => {
                      onNavigate(i);
                      setShowMenu(false);
                    }}
                    className={`flex items-center justify-between w-full text-left px-3.5 py-2 label-text text-[11px] tracking-wider border-b border-ink/15 last:border-0 transition-colors cursor-pointer ${
                      isActive
                        ? "bg-ink text-paper font-bold"
                        : "text-ink hover:bg-paper-dark"
                    }`}
                  >
                    <span>
                      <span className={`mr-2.5 font-mono ${isActive ? "text-gold" : "text-ink-faded"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {name}
                    </span>
                    {isActive && <span className="text-gold text-[10px]">●</span>}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation dock */}
      <div className="bg-cream border-2 border-ink shadow-[4px_4px_0_#141210] overflow-hidden">
        {/* Progress hairline */}
        <div className="h-1 w-full bg-paper-dark">
          <motion.div
            className="h-full bg-gold"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          />
        </div>

        <div className="flex items-center">
          <button
            id="page-prev"
            onClick={() => onNavigate(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className="bg-ink text-paper px-3 py-2 label-text text-[11px] font-bold disabled:opacity-30 hover:bg-gold hover:text-ink transition-colors cursor-pointer"
          >
            ← PREV
          </button>

          <button
            id="page-menu-toggle"
            onClick={() => setShowMenu((prev) => !prev)}
            className="px-3.5 py-2 label-text text-[11px] font-bold text-ink hover:bg-paper-dark transition-colors flex items-center gap-2 cursor-pointer border-x border-ink"
          >
            <span className="text-gold">§</span>
            <span>
              {String(currentPage + 1).padStart(2, "0")} / {totalPages}
            </span>
            <span className="hidden sm:inline text-ink-faded font-normal">
              · {pageNames[currentPage]}
            </span>
          </button>

          <button
            id="page-next"
            onClick={() => onNavigate(Math.min(totalPages - 1, currentPage + 1))}
            disabled={currentPage === totalPages - 1}
            className="bg-ink text-paper px-3 py-2 label-text text-[11px] font-bold disabled:opacity-30 hover:bg-gold hover:text-ink transition-colors cursor-pointer"
          >
            NEXT →
          </button>
        </div>
      </div>
    </div>
  );
}
