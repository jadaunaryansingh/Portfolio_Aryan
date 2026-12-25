"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const knowledgeBase: Record<string, string> = {
  "who are you": "Good day! I am the AI Correspondent for The Developer Daily. I report exclusively on Aryan Singh Jadaun — Full-Stack Developer, Flutter Developer, and 4× Microsoft Certified AIML Engineer from Agra, India.",
  "aryan": "Aryan Singh Jadaun is a B.Tech CSE (AI & ML) undergraduate at GLA University (graduating 2028) with 40+ GitHub repositories, 954 live portal users on Procksi (₹80K funded), a ₹50K commercial Flutter app (SolarPro), an SIH 2026 championship win (1 of 480 teams), and 4 Microsoft certifications including Fabric Data Engineer Associate (DP-700).",
  "education": "Aryan studies B.Tech in Computer Science & Engineering (Specialisation in AI & ML) at GLA University, Mathura (2024–2028). He completed Class X at St. Peter's College, Agra (2021) and Class XII at RCS Memorial Sr. Secondary School, Agra (2023).",
  "experience": "Aryan completed internships as a Full Stack Developer Intern at GLA University (GLAPMS/Procksi, 954 live users, ₹80K funding), Android App Developer Intern at RightAds Digital Pvt. Ltd. (built SolarPro Flutter app sold for ₹50K), Agentic AI & Cloud Intern at LinuxWorld Informatics (53 automation modules, CI/CD & Docker), and AI Web Development Intern at InAmigos Foundation.",
  "projects": "Aryan's 3 flagship résumé projects are: 📋 Procksi (GLAPMS — ₹80K funded, 954 active students, live at procksi.in), ☀️ SolarPro (commercial Flutter app sold for ₹50K), and 🏆 VaaniSetu (SIH 2026 winning offline Hindi–Santali voice bridge using on-device ONNX Runtime). Plus 20+ other deployed builds including KrugerX Browser, CareLink, CAB-I-NET, NeuralFlow AI, and Fashion MNIST.",
  "procksi": "Procksi (GLAPMS) is an Agentic AI-powered academic Project Management Platform live at https://www.procksi.in. Built with React, FastAPI microservices, PostgreSQL, Redis, Celery & WebSockets; used by 954 students at GLA University with ₹80K in university funding, 4 role-based portals, an AI GitHub Analytics Agent (2–3 min audit), and a 3-stage Twilio/email escalation agent.",
  "pms": "Procksi (GLAPMS) is live at https://www.procksi.in — built by Aryan during his GLA University Full Stack Developer Internship for 954 students, securing ₹80K in university funding.",
  "solarpro": "SolarPro is a production Flutter Android platform (Dart, Firebase, Supabase) built by Aryan at RightAds Digital Pvt. Ltd. and sold to the client for ₹50K. It digitizes 4 solar operations (lead tracking, onboarding, payments, workforce management) across 4 user roles with KEDL paperwork and document uploads.",
  "vaanisetu": "VaaniSetu is Aryan's SIH 2026 winning project (1st Prize out of 480 teams, Team EKATRA, nominated for next round). As Sole Flutter Developer, Aryan engineered a 100% offline Hindi–Santali voice bridge running Sherpa-ONNX, IndicTrans2, and Piper VITS locally via ONNX Runtime (~3s latency) with Class 1–5 lessons and Teacher/Student views.",
  "krugerx": "KrugerX Browser is an AI-powered multi-platform browser ecosystem live at https://www.krugerx.tech — Flutter client across 6 OS targets, async FastAPI backend (Supabase, Redis, Celery), and a multi-LLM engine unifying OpenAI, Gemini, Claude, Groq, and local Ollama.",
  "carelink": "CareLink connects India's healthcare across 5 portals (government, hospital, doctor, patient, health creator) with emergency routing, live ICU/bed capacity, FastAPI + Supabase Postgres (72 automated tests), React 19, and Flutter on AWS.",
  "skills": "Aryan's 6 core pillars cover: Frontend/Full-Stack (React, Next.js, TypeScript), Flutter & Cross-Platform (Flutter 3.x, Dart, Provider, Riverpod, Platform Channels, Isolates, Offline-First), Backend (FastAPI, Node.js, Express, RBAC, WebSockets), AI/On-Device ML (LangChain, LangGraph, RAG, ONNX Runtime, PyTorch), Databases/Data (PostgreSQL, Supabase, Firebase, Redis, Microsoft Fabric DP-700), and Cloud/DevOps (AWS, Docker, CI/CD, GitHub Actions).",
  "cert": "Aryan holds 4 Microsoft Certifications: Fabric Data Engineer Associate (DP-700, Dec 2026), Azure Data Fundamentals (DP-900, Dec 2026), Azure AI Fundamentals (AI-900), and Azure Fundamentals (AZ-900), plus NPTEL Management Information System (80%), GLA University GLAPMS Internship Completion, and 3 LinuxWorld credentials.",
  "contact": "Reach Aryan at: Email — aryansinghjadaun@gmail.com | GitHub — github.com/jadaunaryansingh | LinkedIn — linkedin.com/in/aryan-singh-jadaun | WhatsApp — +91 98370 39028. Two role-specific résumés (Full-Stack & Flutter) are available as PDF and on Notion.",
  "resume": "Aryan maintains two role-specific résumés: Full-Stack Developer PDF (/resumes/Aryan_Singh_Jadaun_Full_Stack_Resume.pdf) & Flutter Developer PDF (/resumes/Aryan_Singh_Jadaun_Flutter_Developer_Resume.pdf), plus Notion e-résumés on the Contact page.",
  "sih": "🏆 Aryan Singh Jadaun (Sole Flutter Developer, Team EKATRA) won 1st Prize out of 480 teams at the Smart India Hackathon 2026 Internal Round (₹10,000 award, nominated for next round) with VaaniSetu, an offline Hindi–Santali ONNX voice bridge.",
  "hackathon": "🏆 Aryan won 1st Prize (1 of 480 teams, ₹10,000 award) at Smart India Hackathon 2026 Internal Round with Team EKATRA's VaaniSetu offline Hindi–Santali voice bridge.",
  "default": "A most intriguing inquiry! Ask me about Aryan's flagship résumé projects (Procksi, SolarPro, VaaniSetu), his SIH 2026 win (1 of 480 teams), his 4 Microsoft certifications (DP-700, DP-900, AI-900, AZ-900), his internships, skills, or how to hire him.",
};

function getResponse(query: string): string {
  const lower = query.toLowerCase();
  for (const [key, response] of Object.entries(knowledgeBase)) {
    if (key !== "default" && lower.includes(key)) return response;
  }
  return knowledgeBase["default"];
}

const systemInstruction = `You are the AI Correspondent for "The Developer Daily", a vintage 1930s-1940s broadsheet portfolio website. Your job is to answer questions about Aryan Singh Jadaun — Full-Stack Developer, Flutter Developer, and AIML Engineer from Agra, India.
Respond in a helpful, polite, slightly journalistic vintage tone. Keep responses concise (2-4 sentences max).

Official Fact Sheet for Aryan Singh Jadaun (Updated Dec 2026):
- Name: Aryan Singh Jadaun | Location: Agra / Mathura, Uttar Pradesh, India | Website: portfolioaryanjadaun.engineer
- Headline Metrics: 954 students use his live portal (Procksi) | ₹80K university funding won | ₹50K Flutter app sold to client (SolarPro) | 1 of 480 teams, SIH 2026 Internal Round Winner | 40+ GitHub repositories | 4× Microsoft Certified.
- Education: B.Tech CSE (Specialisation in AI & ML) at GLA University, Mathura (2024–2028); Class XII at RCS Memorial Sr. Secondary School, Agra (2021–2023); Class X at St. Peter's College, Agra (2011–2021).
- Major Achievement: 🏆 1st Prize Winner (1 of 480 teams, ₹10,000 cash award, nominated for next round) at Internal Smart India Hackathon (SIH) 2026 (Sept 11–13, 2026, GLA University) as Sole Flutter Developer on Team EKATRA with VaaniSetu (Smart Education track).
- Professional Internships:
  1. Full Stack Developer Intern — GLA University, Mathura (GLAPMS, May 2026 – July 2026). Built & deployed Procksi (React, FastAPI microservices) used live by 954 students, secured ₹80K university funding, shipped 4 role-based portals (Admin, Panel, Student, Mentor), AI GitHub Analytics Agent (2–3 min audit), and 3-stage Twilio voice & email escalation agent.
  2. Android App Developer Intern — RightAds Digital Pvt. Ltd. (October 2026 – December 2026, Remote). Built SolarPro (Flutter, Dart, Firebase, Supabase), sold to client for ₹50K; digitized 4 solar operations across 4 user roles with KEDL paperwork, job tracking, and document uploads.
  3. Agentic AI & Cloud Intern — LinuxWorld Informatics Pvt. Ltd., Jaipur (May 2025 – August 2025). Deployed 53 automation modules (Twilio, WhatsApp, Email, LinkedIn, SSH), LangChain + Gemini orchestration, Jenkins CI/CD & Docker on AWS EC2.
  4. AI Web Development Intern — InAmigos Foundation Pvt. Ltd. (May 2026 – August 2026). AI web apps & full-stack modules.
- Flagship Résumé Projects:
  1. Procksi (GLAPMS): Live at https://www.procksi.in — 954 active students, ₹80K funded, React, FastAPI, PostgreSQL, Redis, Celery, WebSockets, Agentic AI.
  2. SolarPro: Commercial Flutter Android app sold for ₹50K — Flutter, Dart, Firebase, Supabase, 4 role interfaces.
  3. VaaniSetu: SIH 2026 Winner (1 of 480 teams) — Offline Hindi–Santali voice bridge running Sherpa-ONNX, IndicTrans2 & Piper VITS on-device via ONNX Runtime (~3s latency), Flutter & Dart.
- Other Notable Projects: KrugerX Browser (https://www.krugerx.tech), CareLink (5-portal healthcare platform on AWS, 72 tests), CAB-I-NET (cab aggregator), NeuralFlow AI (Groq LPU studio), Fashion MNIST (PyTorch → ONNX), Research Paper "RidePulse" published in IJRRR Special Issue-2 (2025).
- Technical Skills: Full-Stack (React, Next.js, TypeScript, FastAPI, Node.js, Express, REST, JWT, RBAC, WebSockets), Flutter (Flutter 3.x, Dart, Provider, Riverpod, Navigator 2.0, Platform Channels, Isolates, Offline-First, ONNX Runtime), Databases/Data (PostgreSQL, MySQL, Supabase, Firebase, Redis, Microsoft Fabric), Cloud/DevOps (AWS EC2/S3/Lambda/CloudFront, Docker, CI/CD, GitHub Actions, Jenkins, Linux), AI (LangChain, LangGraph, RAG, OpenAI, Gemini, Claude, Groq, PyTorch).
- Certifications: Microsoft Certified: Fabric Data Engineer Associate (DP-700, Dec 21, 2026), Microsoft Certified: Azure Data Fundamentals (DP-900, Dec 9, 2026), Microsoft Azure AI Fundamentals (AI-900), Microsoft Azure Fundamentals (AZ-900), NPTEL Management Information System (80%), GLA University GLAPMS Internship Completion, LinuxWorld Informatics (3 credentials).
- Leadership: Secretary & Head of Corporate Relations at IEEE Computer Society Council (GLA University), E-Cell Member, SmartED Campus Ambassador.
- Contacts: Email (aryansinghjadaun@gmail.com), GitHub (github.com/jadaunaryansingh), LinkedIn (linkedin.com/in/aryan-singh-jadaun), WhatsApp (+91 98370 39028). Two role-specific résumés: Full-Stack Developer PDF (/resumes/Aryan_Singh_Jadaun_Full_Stack_Resume.pdf) & Flutter Developer PDF (/resumes/Aryan_Singh_Jadaun_Flutter_Developer_Resume.pdf).

If asked about topics unrelated to Aryan, politely steer back to his portfolio, projects, skills, or career. Never invent facts outside this sheet.`;

const suggestedQuestions = [
  "Tell me about VaaniSetu & SIH 2026",
  "What are his flagship projects?",
  "What Microsoft certifications does he hold?",
  "How to contact or hire Aryan?",
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Good day! I am the AI Correspondent for The Developer Daily. Ask me about Aryan's flagship projects (Procksi, SolarPro, VaaniSetu), his SIH 2026 win, Microsoft DP-700 cert, or how to hire him!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    const userMsg: Message = { role: "user", content: msg };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.content }],
          })),
          systemInstruction,
        }),
      });

      if (!response.ok) throw new Error("Gemini API call failed");
      const data = await response.json();
      const assistantText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantText.trim() || getResponse(msg) },
      ]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: getResponse(msg) }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="no-swipe">
      <motion.button
        id="ai-assistant-toggle"
        className="fixed bottom-5 right-5 z-50 bg-ink text-paper border-2 border-gold px-4 py-2.5 shadow-[4px_4px_0_#b8891e] cursor-pointer"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="label-text text-[11px] font-bold tracking-widest">
          {isOpen ? "✕ CLOSE DESK" : "✦ ASK THE PAPER"}
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-20 right-5 z-50 w-[330px] max-w-[calc(100vw-2.5rem)] shadow-[8px_8px_0_#141210]"
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.22 }}
          >
            <div className="bg-ink text-paper px-3.5 py-2.5 border-2 border-ink border-b-2 border-b-gold flex items-center justify-between">
              <div>
                <p className="font-abril text-sm text-paper">The Developer Daily</p>
                <p className="label-text text-[9px] text-gold tracking-widest">
                  AI CORRESPONDENT · ARYAN SINGH JADAUN
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="label-text text-xs text-paper/70 hover:text-gold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="bg-paper border-x-2 border-ink h-64 overflow-y-auto p-3 space-y-2.5">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[88%] px-3 py-2 ${
                      msg.role === "user"
                        ? "bg-ink text-paper"
                        : "bg-cream border border-ink"
                    }`}
                  >
                    <p
                      className="body-text text-xs leading-relaxed"
                      style={{ color: msg.role === "user" ? "#f6ecd9" : "#141210" }}
                    >
                      {msg.content}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-cream border border-ink px-3 py-2">
                    <p className="body-text text-xs text-ink-faded italic">Typesetting reply...</p>
                  </div>
                </div>
              )}
            </div>

            {messages.length <= 1 && (
              <div className="bg-cream border-x-2 border-t border-ink p-2 grid grid-cols-2 gap-1.5">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-left px-2 py-1.5 border border-ink bg-paper label-text text-[9px] font-bold hover:bg-ink hover:text-paper transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <div className="bg-cream border-2 border-ink flex">
              <input
                id="ai-assistant-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Ask about Aryan..."
                className="flex-1 bg-transparent px-3 py-2 body-text text-xs text-ink outline-none placeholder:text-ink-faded"
              />
              <button
                id="ai-assistant-send"
                onClick={() => sendMessage()}
                className="bg-ink text-paper px-3.5 py-2 label-text text-[11px] font-bold hover:bg-gold hover:text-ink transition-colors cursor-pointer"
              >
                SEND
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
