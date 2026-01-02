"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { WorkingDrawings } from "@/components/sections/WorkingDrawings";
import { Contact } from "@/components/sections/Contact";
import { AIRecommendations } from "@/components/ui/AIRecommendations";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <WorkingDrawings />
      <Contact />
      <AIRecommendations />

      <footer className="py-12 px-6 bg-architectural-blue text-white/40 text-[10px] uppercase tracking-[0.2em] text-center border-t border-white/5 space-y-2">
        <p>&copy; {new Date().getFullYear()} Fadhili Obiria M. All rights reserved.</p>
        <p className="opacity-60">
          Designed and created by Michael Mokua |
          <a href="https://michael-s-portfolio.vercel.app/" target="_blank" className="hover:text-white transition-colors ml-1">Website</a> |
          Email: michaelcartelo03@gmail.com |
          Phone: 0110254359 |
          <a href="https://instagram.com/whoismichaia" target="_blank" className="hover:text-white transition-colors ml-1">Instagram: @whoismichaia</a>
        </p>
      </footer>
    </main>
  );
}
