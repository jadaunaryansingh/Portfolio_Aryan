import type { Metadata } from "next";
import "./globals.css";
import NewspaperApp from "@/components/NewspaperApp";

export const metadata: Metadata = {
  title: "The Developer Daily — Aryan Singh Jadaun | Full-Stack & Flutter Developer · AIML Engineer",
  description: "Vintage newspaper-style portfolio of Aryan Singh Jadaun — Full-Stack Developer (React, FastAPI, Node.js), Flutter Developer (Android, iOS, Desktop), AIML Engineer, SIH 2026 Winner (1 of 480 teams), and 4x Microsoft Certified builder.",
  keywords: ["Full-Stack Developer", "Flutter Developer", "AI Engineer", "FastAPI", "React", "LangGraph", "Portfolio", "Aryan Singh Jadaun"],
  openGraph: {
    title: "The Developer Daily — Aryan Singh Jadaun",
    description: "954 live portal users · ₹80K university funding · ₹50K Flutter app sold · SIH 2026 Winner (1 of 480 teams)",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <NewspaperApp />
        {children}
      </body>
    </html>
  );
}
