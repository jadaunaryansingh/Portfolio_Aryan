"use client";

import { motion } from "framer-motion";

const tickerItems = [
  "★ 🏆 SIH 2026 WINNER (1 OF 480 TEAMS): ARYAN SINGH JADAUN & TEAM EKATRA WIN 1ST PRIZE WITH VAANISETU OFFLINE HINDI-SANTALI VOICE BRIDGE (₹10,000 AWARD)!",
  "★ PROCKSI (GLAPMS): LIVE AI PROJECT MANAGEMENT PORTAL SERVING 954 STUDENTS AT GLA UNIVERSITY · ₹80,000 FUNDING SECURED",
  "★ SOLARPRO: PRODUCTION FLUTTER ANDROID APP BUILT AT RIGHTADS DIGITAL SOLD TO CLIENT FOR ₹50,000",
  "★ 4× MICROSOFT CERTIFIED: FABRIC DATA ENGINEER ASSOCIATE (DP-700) · AZURE DATA (DP-900) · AZURE AI (AI-900) · AZURE (AZ-900)",
  "★ KRUGERX BROWSER: AI-POWERED MULTI-PLATFORM FLUTTER BROWSER & MULTI-LLM ENGINE LIVE AT KRUGERX.TECH",
  "★ CARELINK: CONNECTED 5-PORTAL HEALTHCARE PLATFORM DEPLOYED ON AWS (CLOUDFRONT, S3, EC2) WITH 72 AUTOMATED TESTS",
  "★ PUBLISHED RESEARCH: RIDEPULSE ML SURGE FORECASTING PAPER INDEXED IN IJRRR SPECIAL ISSUE-2",
  "★ OPEN TO WORK: FULL-STACK DEVELOPER (REACT · FASTAPI · NODE.JS) & FLUTTER DEVELOPER SEEKING OPPORTUNITIES",
];

export default function BreakingNewsTicker() {
  const fullText = tickerItems.join("   ·   ");

  return (
    <div className="ticker-wrap border-t-2 border-b-2 border-ink">
      <div className="flex items-center">
        <div className="bg-ink text-paper px-3 py-1.5 shrink-0 z-10">
          <span className="label-text font-bold tracking-widest text-xs">BREAKING</span>
        </div>
        <div className="relative overflow-hidden flex-1">
          <div className="ticker-content label-text text-xs py-1.5 text-ink">
            {fullText}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{fullText}
          </div>
        </div>
      </div>
    </div>
  );
}
