/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import BirthForm from "./components/BirthForm";
import ChatInterface from "./components/ChatInterface";
import { BirthDetails } from "./lib/gemini";
import { Sparkles } from "lucide-react";

export default function App() {
  const [birthDetails, setBirthDetails] = useState<BirthDetails | null>(null);

  return (
    <div className="min-h-screen bg-[#f5f5f0] font-serif text-[#1a1a1a]">
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#5A5A40] blur-[120px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#5A5A40] blur-[120px]" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen">
        {!birthDetails ? (
          <div className="space-y-12 w-full max-w-2xl text-center">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#5A5A40]/10 text-[#5A5A40] text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Ancient Wisdom Meets Modern AI
              </div>
              <h1 className="text-6xl md:text-7xl font-serif tracking-tight text-[#1a1a1a]">
                Jyotish <span className="italic text-[#5A5A40]">AI</span>
              </h1>
              <p className="text-xl text-[#5A5A40]/70 max-w-lg mx-auto leading-relaxed">
                Unlock the secrets of your destiny with personalized Vedic astrology readings powered by advanced intelligence.
              </p>
            </div>
            <BirthForm onSubmit={setBirthDetails} />
          </div>
        ) : (
          <div className="w-full space-y-8">
            <div className="flex justify-between items-end max-w-4xl mx-auto w-full px-4">
              <div>
                <h1 className="text-3xl font-serif text-[#1a1a1a]">Your Reading</h1>
                <p className="text-[#5A5A40]/70 italic">Consulting the stars for your path</p>
              </div>
              <button 
                onClick={() => setBirthDetails(null)}
                className="text-sm text-[#5A5A40] hover:underline underline-offset-4"
              >
                Change Birth Details
              </button>
            </div>
            <ChatInterface birthDetails={birthDetails} />
          </div>
        )}
      </main>

      <footer className="relative z-10 py-8 text-center text-[#5A5A40]/40 text-sm">
        <p>© {new Date().getFullYear()} Jyotish AI • Vedic Astrology Guide</p>
      </footer>
    </div>
  );
}

