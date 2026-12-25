"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { routes, getPageIndex } from "@/lib/routes";
import VintageLoader from "@/components/ui/VintageLoader";
import PageNavigator from "@/components/ui/PageNavigator";
import AIAssistant from "@/components/ui/AIAssistant";
import Page1FrontCover from "@/components/pages/Page1FrontCover";
import Page2About from "@/components/pages/Page2About";
import Page3Experience from "@/components/pages/Page3Experience";
import Page4Projects from "@/components/pages/Page4Projects";
import Page5Hackathon from "@/components/pages/Page5Hackathon";
import Page5Research from "@/components/pages/Page5Research";
import Page6Certifications from "@/components/pages/Page6Certifications";
import Page7Skills from "@/components/pages/Page7Skills";
import Page8GitAnalysis from "@/components/pages/Page8GitAnalysis";
import Page8Blogs from "@/components/pages/Page8Blogs";
import Page9Contact from "@/components/pages/Page9Contact";

const pages = [
  { component: Page1FrontCover, name: "Front Cover" },
  { component: Page2About, name: "About Me" },
  { component: Page3Experience, name: "Experience" },
  { component: Page4Projects, name: "Projects" },
  { component: Page5Hackathon, name: "SIH Hackathon 2026" },
  { component: Page5Research, name: "Research Paper" },
  { component: Page6Certifications, name: "Certifications" },
  { component: Page7Skills, name: "Skills" },
  { component: Page8GitAnalysis, name: "Git Dispatch" },
  { component: Page8Blogs, name: "Blogs" },
  { component: Page9Contact, name: "Classifieds" },
];

// Page flip animation variants
const pageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
    rotateY: direction > 0 ? 15 : -15,
    scale: 0.95,
  }),
  center: {
    x: 0,
    opacity: 1,
    rotateY: 0,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 200, damping: 25 },
      opacity: { duration: 0.3 },
      rotateY: { duration: 0.5 },
      scale: { duration: 0.4 },
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? "-100%" : "100%",
    opacity: 0,
    rotateY: direction > 0 ? -15 : 15,
    scale: 0.95,
    transition: {
      x: { type: "spring", stiffness: 200, damping: 25 },
      opacity: { duration: 0.3 },
    },
  }),
};

// Page corner fold hint
function PageCornerHint({ side }: { side: "left" | "right" }) {
  return (
    <motion.div
      className={`fixed bottom-0 ${side === "right" ? "right-0" : "left-0"} z-40 pointer-events-none`}
      animate={{
        [side === "right" ? "borderBottomRightRadius" : "borderBottomLeftRadius"]: ["0px", "20px", "0px"],
      }}
      transition={{ duration: 3, repeat: Infinity, delay: side === "right" ? 0 : 1.5 }}
    >
      <div
        className="w-12 h-12"
        style={{
          background: `linear-gradient(${side === "right" ? "135deg" : "45deg"}, transparent 50%, rgba(0,0,0,0.1) 50%)`,
        }}
      />
    </motion.div>
  );
}



export default function NewspaperApp() {
  const router = useRouter();
  const pathname = usePathname();
  const pageIndex = getPageIndex(pathname);
  // The URL is the source of truth for which page is showing.
  const currentPage = Math.max(0, pageIndex);

  const [isLoading, setIsLoading] = useState(true);
  const [direction, setDirection] = useState(0);
  const [prevPage, setPrevPage] = useState(currentPage);

  // Derive the flip direction from URL changes (covers links, swipes AND browser back/forward).
  if (currentPage !== prevPage) {
    setDirection(currentPage > prevPage ? 1 : -1);
    setPrevPage(currentPage);
  }
  const [isMobile, setIsMobile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Mouse-based swipe detection for desktop
  const mouseStartX = useRef<number | null>(null);
  const mouseStartY = useRef<number | null>(null);
  const mouseMoved = useRef(false);

  // Check for mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        navigateTo(Math.min(pages.length - 1, currentPage + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        navigateTo(Math.max(0, currentPage - 1));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [currentPage]);

  // Reset window scroll position on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navigateTo = useCallback(
    (page: number) => {
      if (page === currentPage || !routes[page]) return;
      router.push(routes[page].path, { scroll: false });
    },
    [currentPage, router]
  );

  // Desktop mouse swipe handlers
  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    // Only track left mouse button, and ignore clicks on interactive elements
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('a, button, input, textarea, select, [role="button"], .no-swipe')) return;
    mouseStartX.current = e.clientX;
    mouseStartY.current = e.clientY;
    mouseMoved.current = false;
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (mouseStartX.current === null) return;
    const dx = Math.abs(e.clientX - mouseStartX.current);
    if (dx > 5) mouseMoved.current = true;
  }, []);

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    if (mouseStartX.current === null || mouseStartY.current === null) {
      setIsDragging(false);
      return;
    }
    const dx = e.clientX - mouseStartX.current;
    const dy = Math.abs(e.clientY - mouseStartY.current);
    const absDx = Math.abs(dx);

    // Only trigger swipe if horizontal movement is dominant and exceeds threshold
    if (absDx > 60 && absDx > dy * 1.5) {
      if (dx < 0) {
        navigateTo(Math.min(pages.length - 1, currentPage + 1));
      } else {
        navigateTo(Math.max(0, currentPage - 1));
      }
    }

    mouseStartX.current = null;
    mouseStartY.current = null;
    mouseMoved.current = false;
    setIsDragging(false);
  }, [currentPage, navigateTo]);

  const handleMouseLeave = useCallback(() => {
    mouseStartX.current = null;
    mouseStartY.current = null;
    mouseMoved.current = false;
    setIsDragging(false);
  }, []);

  const CurrentPage = pages[currentPage].component;

  // Not a newspaper route (e.g. 404): let Next.js render the not-found page instead.
  if (pageIndex === -1) return null;

  return (
    <main
      className="relative overflow-hidden"
      style={{ minHeight: "100dvh", background: "#f5e9d4" }}
    >
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            className="fixed inset-0 z-[100]"
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.6 }}
          >
            <VintageLoader onComplete={() => setIsLoading(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <>


          {/* Paper corner hints (desktop only) */}
          {!isMobile && (
            <>
              <PageCornerHint side="left" />
              <PageCornerHint side="right" />
            </>
          )}

          {/* Page flip container — Desktop & Mobile */}
          <div
            className="page-flip-container"
            style={{
              perspective: "2000px",
              minHeight: "100dvh",
              userSelect: "none",
              WebkitUserSelect: "none",
              cursor: isDragging ? "grabbing" : "grab",
            }}
            onMouseDown={!isMobile ? handleMouseDown : undefined}
            onMouseMove={!isMobile ? handleMouseMove : undefined}
            onMouseUp={!isMobile ? handleMouseUp : undefined}
            onMouseLeave={!isMobile ? handleMouseLeave : undefined}
          >
            {/* Newspaper drop shadow */}
            <div
              className="fixed inset-0 pointer-events-none z-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, transparent 60%, rgba(0,0,0,0.15) 100%)",
              }}
            />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentPage}
                custom={direction}
                variants={pageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full min-h-screen"
                style={{
                  transformOrigin: direction > 0 ? "left center" : "right center",
                  userSelect: "none",
                  WebkitUserSelect: "none",
                }}
                drag={isMobile ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.15}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) {
                    navigateTo(Math.min(pages.length - 1, currentPage + 1));
                  } else if (info.offset.x > 60) {
                    navigateTo(Math.max(0, currentPage - 1));
                  }
                }}
              >
                {/* Page fold shadow */}
                <div className="page-fold-shadow" />
                {/* Left page fold shadow */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-10 pointer-events-none z-10"
                  style={{
                    background: "linear-gradient(to right, rgba(0,0,0,0.08), transparent)",
                  }}
                />
                {/* Persistent Editorial Running Header on inner pages */}
                {currentPage > 0 && (
                  <div className="sticky top-0 z-30 bg-cream/95 backdrop-blur-sm border-b-2 border-ink no-swipe">
                    <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between gap-3">
                      <button
                        onClick={() => navigateTo(0)}
                        className="font-abril text-sm sm:text-base text-ink tracking-wide hover:text-gold transition-colors cursor-pointer shrink-0"
                      >
                        The Developer Daily
                      </button>
                      <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
                        {pages.map((p, idx) => (
                          <button
                            key={p.name}
                            onClick={() => navigateTo(idx)}
                            className={`px-2 py-1 label-text text-[10px] font-bold shrink-0 transition-colors cursor-pointer ${
                              currentPage === idx
                                ? "bg-ink text-paper"
                                : "text-ink-faded hover:text-ink hover:bg-paper-dark"
                            }`}
                          >
                            {p.name === "SIH Hackathon 2026" ? "SIH 2026" : p.name}
                          </button>
                        ))}
                      </div>
                      <span className="hidden lg:inline label-text text-[10px] font-bold text-gold shrink-0">
                        PAGE {String(currentPage + 1).padStart(2, "0")} OF {pages.length}
                      </span>
                    </div>
                  </div>
                )}
                <CurrentPage onNavigate={navigateTo} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Page Navigator */}
          <PageNavigator
            currentPage={currentPage}
            totalPages={pages.length}
            onNavigate={navigateTo}
            pageNames={pages.map((p) => p.name)}
          />

          {/* Page indicator dots (desktop) */}
          {!isMobile && (
            <div className="fixed top-1/2 right-4 -translate-y-1/2 z-40 flex flex-col gap-2">
              {pages.map((_, i) => (
                <button
                  key={i}
                  id={`page-dot-${i}`}
                  onClick={() => navigateTo(i)}
                  className={`w-2 h-2 border border-ink transition-all duration-300 ${
                    currentPage === i ? "bg-ink scale-125" : "bg-transparent"
                  }`}
                  title={pages[i].name}
                />
              ))}
            </div>
          )}

          {/* AI Assistant */}
          <AIAssistant />


        </>
      )}
    </main>
  );
}
