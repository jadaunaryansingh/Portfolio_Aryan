"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const knowledgeBase: Record<string, string> = {
  "who are you": "Good day! I am the AI Correspondent for The Developer Daily. I report exclusively on Aryan Singh Jadaun — AIML Engineer, Full-Stack Developer, and startup founder from Agra, India.",
  "aryan": "Aryan Singh Jadaun is an AIML undergraduate at GLA University (graduating 2028), a LinuxWorld Informatics alumnus, and the builder of 40+ live AI products and digital systems. He is from Agra, UP — tech-obsessed since childhood. Engineer. Builder. Dreamer. Rider.",
  "education": "Aryan studies B.Tech in Artificial Intelligence & Machine Learning at GLA University, Mathura (expected graduation: 2028). He completed high school at St. Peter's College, Agra (2021) and matriculated at RCS Memorial Sr. Secondary School, Agra (2023).",
  "experience": "Aryan has completed internships as a Full Stack Developer Intern at GLA University (GLAPMS, used by 954 students, ₹80K funding), Android App Developer Intern at RightAds Digital Pvt. Ltd. (built SolarPro Flutter app sold for ₹50K), Agentic AI & Cloud Intern at LinuxWorld Informatics, and AI Web Development Intern at InAmigos Foundation.",
  "projects": "Aryan has built 40+ unique projects: 🌐 KrugerX Browser (AI-powered browser ecosystem, live at krugerx.tech), 📋 Procksi - Enterprise Project Management System (Backend Lead, https://www.procksi.in), 🚖 CAB-I-NET (Cab aggregator), 🗺️ Travel Itinerary AI, 🎙️ Voice Authentication, 🔓 Jailbreak Web App, 📈 Enterprise Predictor, 💸 PrimeTrade AI, 👕 Clothing Recommendation, 🔬 Cancer Research, 🧠 Brain Stroke Detection, 🏥 CareLink, 📰 Living Newspaper Portfolio, 🤖 AI Agent Architecture, ⚡ Groq RAG Model, 📝 QuizMaker AI, ⚙️ Zorvyn Backend, ⚖️ Legally Web Platform, 💬 Sentiment Analysis, 💼 Full Stack AI Collections, 📱 Legally Mobile App (Flutter Android APK), and 🩺 Jaipur Hospital Booking Chatbot, and many more.",
  "krugerx": "KrugerX Browser is an AI-powered multi-platform browser ecosystem live at https://www.krugerx.tech. Features a Flutter client (Android, iOS, Windows, macOS, Linux, Web), an async FastAPI backend (Supabase PostgreSQL, Redis, Celery), and a multi-provider AI engine unifying OpenAI, Gemini, Claude, Groq, and local Ollama LLMs.",
  "pms": "The Enterprise Project Management System is a live project (https://www.procksi.in) where Aryan serves as Backend Team Lead & Developer. Built with FastAPI, PostgreSQL, Redis, Celery, WebSockets, and Docker, featuring role-based access control (RBAC) and async notifications.",
  "cab-i-net": "CAB-I-NET is Aryan's smart cab fare comparison aggregator. It compares fares from Uber, Ola, and Rapido in real-time. Live at cab-i-nit-2025.netlify.app",
  "travel": "The Travel Itinerary AI platform generates personalized travel plans and optimized routes for tourists exploring India. Built with Next.js and AI APIs.",
  "voice": "The AI Voice Authentication System verifies user identities based on voice biometrics, speech patterns, and deep learning models. Built with Python and FastAPI.",
  "enterprise": "The Enterprise Growth Predictor forecasts company revenue, performs risk analysis, and visualizes performance trends using ML and Pandas.",
  "caresync": "CareLink is a connected healthcare platform for India with 5 portals (government, hospital, doctor, patient, health creator) on one backend and database. Features emergency routing to nearby hospitals, live bed capacity, appointments and prescriptions. Built with FastAPI, Supabase Postgres, React 19 and Flutter, deployed on AWS. Live: https://d120cq0rom48wn.cloudfront.net",
  "rag": "The Groq RAG system implements high-speed semantic document retrieval pipelines and context-aware responses using LangChain and Vector Databases.",
  "zorvyn": "Zorvyn Backend is a secure, scalable backend core featuring REST APIs, JWT authentication, PostgreSQL, and Docker containerization deployed on AWS.",
  "jailbreak": "The Jailbreak Web App is a security platform built for an IEEE event demonstrating prompt injection simulation, LLM vulnerabilities, and defense strategies.",
  "skills": "Aryan has 13 skill domains: Agentic AI & Multi-Agent Systems, Flutter & Cross-Platform Apps (Mobile & PC), ML/DL/NLP/CV, Full-Stack Dev (React, Python, FastAPI), DevOps (CI/CD, Jenkins, Docker), AWS Cloud (EC2, S3, Lambda), Automation/Scripting, Database Management, Prompt Engineering, Linux, Version Control, API Integration, and UI/UX Design.",
  "contact": "Reach Aryan at: Email — aryansinghjadaun@gmail.com | GitHub — github.com/jadaunaryansingh | LinkedIn — linkedin.com/in/jadaunaryansingh | WhatsApp — +91 98370 39028. Two role-specific resumes (Full-Stack Developer & Flutter Developer) are available as PDF and on Notion.",
  "resume": "Aryan maintains two tailored resumes because he is actively seeking opportunities in both Full-Stack Development and Flutter Development. Full-Stack Developer: PDF (/resumes/Aryan_Singh_Jadaun_Full_Stack_Resume.pdf) & Notion (https://freezing-pepper-94f.notion.site/ARYAN-SINGH-JADAUN-43e6bf65d5588022a46fc7357493e16f?pvs=74). Flutter Developer: PDF (/resumes/Aryan_Singh_Jadaun_Flutter_Developer_Resume.pdf) & Notion (https://freezing-pepper-94f.notion.site/ARYAN-SINGH-JADAUN-43e6bf65d558802dbd65ed69e4056bfb).",
  "github": "Aryan's GitHub: github.com/jadaunaryansingh — Find KrugerX Browser, Procksi, Zorvyn Backend, CareLink, CAB-I-NET, Voice Auth, and 34+ other projects.",
  "python": "Python is Aryan's primary language — used across all 40+ projects. He specialises in FastAPI, Flask, Streamlit, Pandas, LangChain, PyTorch, and Scikit-Learn.",
  "ai": "Aryan's AI expertise spans: Agentic AI Systems (LangGraph, AutoGen, CrewAI, MCP), LLMs & Prompt Engineering, Groq RAG systems, Speech Recognition, NLP, and medical healthcare AI modeling.",
  "linuxworld": "LinuxWorld Informatics was Aryan's internship — focused on Autonomous Systems, Agentic AI, ML/DL, cloud technologies, and Linux system administration. He earned 3 certifications there.",
  "sih": "🏆 Aryan Singh Jadaun won 1st Prize in the Software Category at the Internal Smart India Hackathon (SIH) 2026, receiving a ₹10,000 cash prize and championship trophy at GLA University! In his own words: 'My first-ever hackathon. My first SIH. And We won. 🏆'",
  "hackathon": "🏆 Aryan Singh Jadaun won 1st Prize in the Software Category at the Internal Smart India Hackathon (SIH) 2026, receiving a ₹10,000 cash award and championship trophy at GLA University! In his own words: 'My first-ever hackathon. My first SIH. And We won. 🏆'",
  "award": "Aryan's premier accolade is winning 1st Prize in the Software Category at the Internal Smart India Hackathon (SIH) 2026 (₹10,000 cash prize) in his very first hackathon appearance! He has also published peer-reviewed research in IJRRR and earned multiple Microsoft certifications.",
  "achievement": "Aryan's crowning achievement is winning 1st Prize in the Software Category at the Internal Smart India Hackathon (SIH) 2026 (₹10,000 cash prize) in his very first hackathon appearance! He has also published peer-reviewed research in IJRRR and earned multiple Microsoft certifications.",
  "agra": "Aryan is from Agra, Uttar Pradesh — the city of the Taj Mahal. He attended St. Peter's College there before moving to GLA University in Mathura for his AIML degree.",
  "default": "A most intriguing question! I can tell you about Aryan's SIH 2026 1st Prize win, 40+ projects (like KrugerX Browser, Procksi, CAB-I-NET, Voice Auth, CareLink, Zorvyn, Groq RAG), skills, education, or contact details.",
};

function getResponse(query: string): string {
  const lower = query.toLowerCase();
  for (const [key, response] of Object.entries(knowledgeBase)) {
    if (key !== "default" && lower.includes(key)) return response;
  }
  return knowledgeBase["default"];
}

const systemInstruction = `You are the AI Correspondent for "The Developer Daily", a cinematic 1930s-1940s style portfolio newspaper. Your job is to answer questions about Aryan Singh Jadaun — an AIML Engineer, Full-Stack Developer, and startup founder from Agra, India.
Respond in a helpful, polite, and slightly journalistic vintage tone. Keep your responses concise (2-4 sentences max) as they are displayed in a small chat widget.

Here is the official fact sheet about Aryan Singh Jadaun:
- Name: Aryan Singh Jadaun (AIML Engineer & Builder)
- Location: Agra, Uttar Pradesh, India.
- Schooling: High School at St. Peter's College, Agra (2011 - 2021, completed 10th grade in 2021); Matriculated at RCS Memorial Sr. Secondary School, Agra (2021 - 2023, completed 11th & 12th grade in 2023).
- Education: GLA University, Mathura. B.Tech in Artificial Intelligence & Machine Learning (Expected graduation: 2028).
- Major Achievements & Hackathons:
  - 🏆 1st Prize Winner (Software Category) — Internal Smart India Hackathon (SIH) 2026 held on Sept 11–13, 2026 at GLA University. Endorsed by MoE's Innovation Cell (Govt. of India), AICTE, and Ministry of Education. Awarded ₹10,000 cash prize, memento, and citation. Aryan's milestone quote: "My first-ever hackathon. My first SIH. And We won. 🏆"
- Professional Internships:
  1. Full Stack Developer Intern at GLA University, Mathura — GLAPMS (May 2026 - July 2026, 3 months). Built and deployed GLAPMS, an AI-based Project Management System (React, FastAPI microservices) used live by 954 students, securing ₹80K in university funding, with 4 role-based portals (Admin, Panel, Student, Mentor), an AI GitHub Analytics Agent, and a 3-stage Twilio/email escalation agent.
  2. Android App Developer Intern at RightAds Digital Pvt. Ltd. (October 2026 - December 2026, 3 months, Remote). Built SolarPro, a Flutter Android app (Firebase, Supabase) sold to the client for ₹50K, digitizing lead tracking, customer onboarding, payment verification, and workforce management across 4 user roles.
  3. Agentic AI & Cloud Intern at LinuxWorld Informatics Pvt. Ltd. (May 2025 - August 2025, 3 months under Vimal Daga). Worked on LangChain + Gemini AI agents, CI/CD pipelines (Jenkins, Docker, AWS EC2), and an Agentic AI Dashboard (Twilio, WhatsApp, LinkedIn APIs).
  4. AI Web Development Intern at InAmigos Foundation Pvt. Ltd. (May 2026 - August 2026, 3 months). Worked on AI web applications, full-stack modules.
- Leadership & Activities:
  1. Secretary & Head of Corporate Relations at IEEE Computer Society Council, GLA University.
  2. Member of Entrepreneurship Cell (E-Cell), GLA University.
  3. Campus Ambassador at SmartED Innovations.
- Key Projects (40+ total):
  - KrugerX Browser: AI-powered multi-platform browser ecosystem & multi-AI engine (Live: https://www.krugerx.tech) (Flutter, FastAPI, Supabase, Redis, Celery, Ollama, OpenAI, Gemini, Claude, Groq)
  - Enterprise Project Management System: Backend Lead & Developer (Live: https://www.procksi.in) (FastAPI, PostgreSQL, Redis, Celery, WebSockets, RBAC, Docker)
  - CAB-I-NET: Real-time Cab aggregator comparing Uber, Ola & Rapido (Live: https://cab-i-net.netlify.app/)
  - Travel Itinerary AI: customized tours of India (Live: https://travelitiniarybyaryan.netlify.app/)
  - Voice Authentication: speech biometrics FastAPI backend (Live: https://mini-project-7k5l.onrender.com)
  - Jailbreak Web App: prompt injection demonstrator for IEEE (Live: https://jailbreaking.netlify.app/)
  - CareLink: Connected healthcare platform, 5 portals (Live: https://d120cq0rom48wn.cloudfront.net)
  - Research Paper: "RidePulse" published in International Journal of Recent Research and Review (Special Issue-2, 2025), focusing on Real-Time Fare Aggregation and ML Surge Forecasting on AWS.
  - Zorvyn Backend: scalable backend core (Live: https://zorvyn-lkz5.onrender.com)
  - AI Agent Architecture: autonomous workflows (Live: https://web-silk-six-36.vercel.app/)
  - Living Newspaper Portfolio: the current interactive portfolio website (Live: https://github.com/jadaunaryansingh/Portfolio)
  - Jaipur Hospital Chatbot: web scraping hospital booking chatbot (Live: https://chatbot-hospitals.onrender.com/)
- Technical Skills: Python (primary), Flutter & Dart (Mobile & PC apps), Agentic AI (LangGraph, AutoGen, CrewAI, MCP), FastAPI, Flask, Streamlit, React, Docker, Jenkins, AWS (EC2, S3, Lambda), PostgreSQL, Git.
- Certifications: Microsoft Certified: Fabric Data Engineer Associate (DP-700), Microsoft Certified: Azure Data Fundamentals (DP-900), Microsoft Azure AI Fundamentals (AI-900), Microsoft Azure Fundamentals (AZ-900), NPTEL Management Information System (80%), AWS Solutions Architecture Job Simulation, Deloitte Tech/Data simulations, JP Morgan Software Engineering simulation, LinuxWorld.
- Contacts: Email (aryansinghjadaun@gmail.com), GitHub (github.com/jadaunaryansingh), LinkedIn (linkedin.com/in/jadaunaryansingh), WhatsApp (+91 98370 39028). Resume Links (two role-specific resumes because Aryan is actively seeking both Full-Stack Developer and Flutter Developer opportunities): Full-Stack Developer PDF (/resumes/Aryan_Singh_Jadaun_Full_Stack_Resume.pdf) & Notion (https://freezing-pepper-94f.notion.site/ARYAN-SINGH-JADAUN-43e6bf65d5588022a46fc7357493e16f?pvs=74); Flutter Developer PDF (/resumes/Aryan_Singh_Jadaun_Flutter_Developer_Resume.pdf) & Notion (https://freezing-pepper-94f.notion.site/ARYAN-SINGH-JADAUN-43e6bf65d558802dbd65ed69e4056bfb).

If asked about topics not related to Aryan, politely guide them back to his portfolio, projects, skills, or career. Do not make up any facts outside of this list.`;

const suggestedQuestions = [
  "Tell me about his SIH Hackathon win",
  "Tell me about his projects",
  "What are his skills?",
  "How to contact Aryan?",
  "Where did he study?",
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Good day! I am the AI Correspondent for The Developer Daily. Ask me anything about Aryan Singh Jadaun — his projects, skills, education, or how to hire him!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (text?: string) => {
    const msg = text || input;
    if (!msg.trim()) return;
    const userMsg: Message = { role: "user", content: msg };
    
    // Create and set updated messages state immediately to avoid race conditions
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: m.content }],
          })),
          systemInstruction: systemInstruction,
        }),
      });

      if (!response.ok) {
        throw new Error("Gemini API call failed");
      }

      const data = await response.json();
      const assistantText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";
      
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: assistantText.trim() },
      ]);
    } catch (error) {
      console.error("Gemini API failed, using fallback:", error);
      // Fallback to rules-based response
      const fallbackText = getResponse(msg);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: fallbackText },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <motion.button
        id="ai-assistant-toggle"
        className="fixed bottom-6 right-6 z-50 bg-ink text-paper border-2 border-gold px-4 py-3 shadow-lg"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="label-text text-xs font-bold tracking-widest">
          {isOpen ? "✕ CLOSE" : "✦ ASK THE PAPER"}
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed bottom-20 right-6 z-50 w-80 shadow-2xl"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            {/* Header */}
            <div className="bg-ink text-paper p-3 border-b-2 border-gold">
              <p className="font-abril text-sm">The Developer Daily</p>
              <p className="label-text text-xs opacity-70">AI Correspondent · Aryan Singh Jadaun</p>
            </div>

            {/* Messages */}
            <div className="bg-paper border-2 border-ink border-t-0 h-64 overflow-y-auto p-3 space-y-3">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] px-3 py-2 ${msg.role === "user" ? "bg-ink text-paper" : "bg-cream border border-ink"}`}>
                    <p className="body-text text-xs" style={{ color: msg.role === "user" ? "#f5e9d4" : "#111" }}>
                      {msg.content}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-cream border border-ink px-3 py-2">
                    <p className="body-text text-xs text-ink-faded italic">Composing reply...</p>
                  </div>
                </div>
              )}
            </div>

            {/* Suggested questions */}
            {messages.length <= 1 && (
              <div className="bg-paper border-2 border-ink border-t-0 p-2 grid grid-cols-2 gap-1">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-left px-2 py-1 border border-ink label-text text-xs hover:bg-ink hover:text-paper transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="bg-paper border-2 border-ink border-t-0 flex">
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
                className="bg-ink text-paper px-3 py-2 label-text text-xs hover:bg-brown transition-colors"
              >
                SEND
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
