"use client";

import { motion } from "framer-motion";
import { OrnateRule, PullQuote, SectionDivider, DropCapParagraph } from "@/components/newspaper/Typography";
import VintageStamp from "@/components/newspaper/VintageStamp";
import AdBlock from "@/components/newspaper/AdBlock";

const timeline = [
  { year: "~2010", event: "Tech-obsessed childhood begins in Agra — dismantling gadgets, writing first programs" },
  { year: "2011-2021", event: "High School (Class X) at St. Peter's College, Agra" },
  { year: "2021-2023", event: "Senior Secondary (Class XII) at RCS Memorial Sr. Secondary School, Agra" },
  { year: "2024", event: "Enrolled at GLA University, Mathura — B.Tech CSE (Specialisation in AI & ML), graduating 2028" },
  { year: "May-Aug 2025", event: "Agentic AI & Cloud Intern at LinuxWorld Informatics, Jaipur — deployed 53 automation modules, CI/CD & Docker pipelines" },
  { year: "2025", event: "Published peer-reviewed research paper RidePulse (IJRRR) & earned Microsoft AZ-900 and AI-900 certifications" },
  { year: "May-Jul 2026", event: "Full Stack Developer Intern at GLA University (GLAPMS) — built Procksi portal used by 954 students & secured ₹80K funding" },
  { year: "Sep 2026", event: "🏆 1st Prize Winner (1 of 480 teams, ₹10,000 award) — Smart India Hackathon 2026 Internal Round with VaaniSetu (Team EKATRA)" },
  { year: "Oct-Dec 2026", event: "Android App Developer Intern at RightAds Digital Pvt. Ltd. — built SolarPro Flutter app sold to client for ₹50K" },
  { year: "Dec 2026", event: "Earned Microsoft Certified: Azure Data Fundamentals (DP-900) & Fabric Data Engineer Associate (DP-700)" },
  { year: "Present", event: "Actively seeking Full-Stack Developer & Flutter Developer roles across 40+ GitHub repositories" },
];

const techStack = [
  "React.js", "FastAPI", "Node.js", "Flutter", "Dart",
  "TypeScript", "Python", "PostgreSQL", "Supabase", "Firebase",
  "Redis", "Docker", "AWS", "LangGraph", "ONNX",
];

const stats = [
  { value: "954", label: "Live Portal Users" },
  { value: "₹80K", label: "Funding Won" },
  { value: "₹50K", label: "App Sold" },
  { value: "40+", label: "GitHub Repos" },
];

function HandwrittenSignature() {
  return (
    <motion.svg
      viewBox="0 0 340 70"
      className="w-56 h-14 mt-2"
    >
      <motion.text
        x="10"
        y="48"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontStyle: "italic",
          fontSize: "30px",
          fill: "#111",
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        Aryan Singh Jadaun
      </motion.text>
      <motion.line
        x1="10" y1="55" x2="330" y2="55"
        stroke="#111" strokeWidth="1"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.8 }}
      />
    </motion.svg>
  );
}

export default function Page2About({ onNavigate }: { onNavigate?: (page: number) => void }) {
  return (
    <article className="newspaper-page min-h-screen paper-aged grain-overlay">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Page header */}
        <div className="text-center mb-4">
          <span className="label-text text-xs text-gold font-bold tracking-widest">
            EXCLUSIVE FEATURE INTERVIEW
          </span>
          <OrnateRule thick />
          <motion.h2
            className="headline-xl ink-bleed my-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Inside The Mind Of
            <br />
            A Young AI Engineer
          </motion.h2>
          <OrnateRule thick />
          <p className="label-text text-xs text-ink-faded mt-2">
            BY THE EDITORIAL STAFF · DEVELOPER DAILY CORRESPONDENT · AGRA BUREAU
          </p>
        </div>

        <div className="grid grid-cols-12 gap-6 mt-6">
          {/* Left: Main article */}
          <div className="col-span-12 md:col-span-8">
            <DropCapParagraph
              text="I don't just plan — I ship. Raised in Agra and studying Computer Science & Engineering (AI & ML) at GLA University in Mathura, I have built a philosophy that cuts through the noise of academia: bridge research and real-world systems, always. Across 40+ GitHub repositories, my live portals and commercial apps prove that this philosophy works."
            />

            <p className="body-text mb-4">
              At GLA University&apos;s GLAPMS internship, I built and deployed Procksi (React &amp;
              FastAPI microservices) — now used live by 954 students and backed by ₹80K in
              university funding. At RightAds Digital Pvt. Ltd., I built SolarPro in Flutter,
              Firebase, and Supabase — a production Android app sold to the client for ₹50K. Earlier
              at LinuxWorld Informatics, I deployed 53 automation modules, CI/CD pipelines, and
              Dockerized Agentic AI systems.
            </p>

            <PullQuote
              quote="Bridging research and real-world systems is not a career goal. It's a daily practice. Every project I ship is a bridge."
              attribution="Aryan Singh Jadaun — Full-Stack & Flutter Developer"
            />

            <p className="body-text mb-4">
              On the full-stack side, I architect role-based portals, FastAPI &amp; Node.js
              microservices, PostgreSQL/Supabase/Redis backends, and Dockerized AWS deployments. On
              the mobile side, I ship cross-platform Flutter apps with Provider/Riverpod,
              offline-first architecture, and on-device ONNX ML inference — exemplified by
              VaaniSetu, our offline Hindi–Santali voice bridge that won Smart India Hackathon 2026
              out of 480 teams.
            </p>

            <p className="body-text mb-4">
              Beyond shipping code, I hold 4 Microsoft certifications (AZ-900, AI-900, DP-900, and
              Fabric Data Engineer Associate DP-700), published peer-reviewed research in IJRRR
              (RidePulse), and serve as Secretary &amp; Head of Corporate Relations for the IEEE
              Computer Society Council at GLA University.
            </p>

            <SectionDivider label="CAREER TIMELINE" />

            {/* Timeline */}
            <div className="space-y-3 mb-6">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex gap-4 items-start"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <div className="shrink-0">
                    <span
                      className="bg-ink text-paper px-2 py-0.5 font-bold"
                      style={{ fontFamily: "'Abril Fatface', cursive", fontSize: "0.65rem" }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <div className="flex-1 border-l-2 border-ink pl-3 pb-3">
                    <p className="body-text text-sm">{item.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <SectionDivider />

            <p className="body-text italic border-l-4 border-gold pl-4 mb-4">
              "Tech-obsessed since childhood, raised in Agra. Skilled in Python, Flask,
              Streamlit, Docker & NLP. Passionate about bridging research and real-world
              systems. Engineer. Builder. Dreamer. Rider."
            </p>

            {/* Signature */}
            <div className="mt-6 border-t border-ink pt-4">
              <p className="body-text text-xs text-ink-faded italic mb-1">
                Authenticated by:
              </p>
              <HandwrittenSignature />
              <p className="label-text text-xs mt-1">ARYAN SINGH JADAUN · AIML ENGINEER, GLA UNIVERSITY</p>
            </div>
          </div>

          {/* Right sidebar */}
          <aside className="col-span-12 md:col-span-4 space-y-4">
            {/* Identity card */}
            <div className="border-newspaper p-4">
              <p className="label-text text-xs font-bold tracking-widest border-b border-ink pb-2 mb-3">
                ── IDENTITY CARD ──
              </p>
              <div className="space-y-2">
                {[
                  { label: "Full Name", value: "Aryan Singh Jadaun" },
                  { label: "University", value: "GLA University, Mathura" },
                  { label: "Degree", value: "B.Tech CSE (AI & ML)" },
                  { label: "Graduating", value: "2028" },
                  { label: "Schooling", value: "St. Peter's (X) & RCS Memorial (XII)" },
                  { label: "Internships", value: "GLAPMS · RightAds · LinuxWorld" },
                  { label: "Certifications", value: "4× Microsoft (incl. DP-700)" },
                  { label: "Location", value: "Agra, Uttar Pradesh" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-start gap-2 border-b border-ink border-opacity-10 pb-1.5">
                    <span className="label-text text-xs text-ink-faded">{label}</span>
                    <span className="body-text text-xs font-bold text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="border-newspaper p-4">
              <p className="label-text text-xs font-bold tracking-widest border-b border-ink pb-2 mb-3">
                ── AT A GLANCE ──
              </p>
              <div className="grid grid-cols-2 gap-3">
                {stats.map(({ value, label }) => (
                  <motion.div
                    key={label}
                    whileHover={{ scale: 1.04, y: -2 }}
                    transition={{ type: "spring", stiffness: 320, damping: 20 }}
                    className="text-center border border-ink p-2"
                  >
                    <p className="font-abril text-ink" style={{ fontSize: "1.6rem", lineHeight: 1 }}>
                      {value}
                    </p>
                    <p className="label-text text-xs text-ink-faded mt-1">{label}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tech stack */}
            <div className="border-newspaper p-4">
              <p className="label-text text-xs font-bold tracking-widest border-b border-ink pb-2 mb-3">
                ── CORE ARSENAL ──
              </p>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech) => (
                  <span key={tech} className="border border-ink px-2 py-0.5 label-text text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="border-newspaper p-4">
              <p className="label-text text-xs font-bold tracking-widest border-b border-ink pb-2 mb-2">
                ── RESEARCH INTERESTS ──
              </p>
              {["Agentic AI", "LLMs & Prompt Engineering", "ML/DL", "AWS Cloud", "Computer Vision", "NLP"].map((item) => (
                <p key={item} className="body-text text-xs text-ink-faded py-1 border-b border-ink border-opacity-10">
                  ◆ {item}
                </p>
              ))}
            </div>

            {/* Stamps */}
            <div className="flex flex-col gap-3 items-center">
              <VintageStamp text="SIH 2026 WINNER" color="#c9a227" delay={0.3} />
              <VintageStamp text="4× MICROSOFT CERT" color="#0078d4" delay={0.6} />
              <VintageStamp text="GLA UNIVERSITY" color="#5c4b2d" delay={0.9} />
            </div>

            <AdBlock
              title="Full-Stack & Flutter Engineer"
              body="Aryan Singh Jadaun — 954 live portal users, ₹80K funded, ₹50K commercial Flutter app sold, SIH 2026 Winner (1 of 480 teams). Immediate availability."
              cta="CONTACT NOW →"
              onClick={() => onNavigate?.(10)}
            />
          </aside>
        </div>
      </div>
    </article>
  );
}
