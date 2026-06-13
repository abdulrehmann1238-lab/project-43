"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

export default function StoriesPage() {
  const matchStories = [
    {
      couple: "Olivia & Charles",
      score: 97,
      field: "Organic viticulture & Spatial Design",
      desc: "Olivia, a Napa Valley boutique vineyard owner, matched with Charles, an architectural curator in London. Today, they split their seasons between European salons and California vineyards.",
      image: "https://images.unsplash.com/photo-1464746133101-a2c3f88e0dd9?q=80&w=600&auto=format&fit=crop"
    },
    {
      couple: "Isabella & Marcus",
      score: 96,
      field: "Contemporary Art & Sustainable Investments",
      desc: "Brought together by a shared passion for mid-century minimalism. Isabella Vance met Marcus Sterling on Aura, sparking a connection that now supports multiple global art initiatives.",
      image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1E21] font-sans flex flex-col justify-between">
      <header className="border-b border-[#E9EEF2] bg-[#FAFAF8]/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full border border-[#C5A880] flex items-center justify-center bg-white">
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84]" />
            </div>
            <span className="font-serif text-lg tracking-[0.25em] uppercase">AURA</span>
          </Link>
          <Link href="/" className="text-xs font-semibold uppercase tracking-widest text-[#617A92] hover:text-[#1C1E21] transition-colors">
            Exit
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-20 flex-grow w-full space-y-16">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">Aura Alliances</span>
          <h1 className="text-4xl font-light font-serif text-[#1C1E21] tracking-tight mb-4">
            Editorial Success Chronicles
          </h1>
          <p className="text-sm text-[#617A92] font-light leading-relaxed">
            Read selected chronicles of members who discovered their rare alignments inside our network.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {matchStories.map((story, idx) => (
            <div key={idx} className="bg-white border border-[#E9EEF2] rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="aspect-[4/3] w-full relative overflow-hidden bg-[#F5F5F3]">
                <img src={story.image} alt={story.couple} className="w-full h-full object-cover grayscale-[20%]" />
                <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#DCE5EC] text-xs font-semibold text-[#1C1E21] flex items-center gap-1.5">
                  <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" />
                  {story.score}%
                </div>
              </div>
              <div className="p-8">
                <span className="text-[9px] tracking-widest text-[#6B8A84] uppercase font-semibold block mb-1">Matched in {story.field}</span>
                <h3 className="font-serif text-xl font-light text-[#1C1E21] mb-4">{story.couple}</h3>
                <p className="text-xs text-[#617A92] leading-relaxed font-light">{story.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-[#E9EEF2] py-8 text-center text-[9px] text-[#617A92] uppercase tracking-[0.3em]">
        Aura Global Operations &bull; London, UK
      </footer>
    </div>
  );
}
