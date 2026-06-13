"use client";

import React from "react";
import Link from "next/link";

export default function BlogPage() {
  const articles = [
    {
      title: "The Art of Slow Introductions",
      category: "Philosophy &bull; 5 min read",
      desc: "In an era of rapid matches and text fatigue, we examine why a curated, double-blind approach yields deeper connections.",
      date: "June 10, 2026",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop"
    },
    {
      title: "Spatial Structure and Relationship Alignment",
      category: "Architecture &bull; 8 min read",
      desc: "How architectural spaces influence spatial psychology, spark chemistry, and shape our long-term aesthetic values.",
      date: "May 28, 2026",
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop"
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
          <span className="text-[10px] tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">The Journal</span>
          <h1 className="text-4xl font-light font-serif text-[#1C1E21] tracking-tight mb-4">
            Aura Publication
          </h1>
          <p className="text-sm text-[#617A92] font-light leading-relaxed">
            Intellectual exploration of connection, design aesthetics, and the nuances of private matchmaking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {articles.map((art, idx) => (
            <article key={idx} className="group bg-white border border-[#E9EEF2] rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="aspect-[16/10] w-full relative overflow-hidden bg-[#F5F5F3]">
                <img src={art.image} alt={art.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103" />
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[9px] tracking-widest text-[#6B8A84] uppercase font-semibold" dangerouslySetInnerHTML={{ __html: art.category }} />
                  <span className="text-[9px] text-[#617A92] font-light uppercase tracking-wider">{art.date}</span>
                </div>
                <h3 className="font-serif text-xl font-light text-[#1C1E21] mb-3 group-hover:text-[#C5A880] transition-colors">{art.title}</h3>
                <p className="text-xs text-[#617A92] leading-relaxed font-light mb-6">{art.desc}</p>
                <span className="text-[10px] tracking-widest text-[#C5A880] group-hover:text-[#1C1E21] uppercase font-semibold transition-colors">
                  Read Article &rarr;
                </span>
              </div>
            </article>
          ))}
        </div>
      </main>

      <footer className="border-t border-[#E9EEF2] py-8 text-center text-[9px] text-[#617A92] uppercase tracking-[0.3em]">
        Aura Press Syndicate &bull; London, UK
      </footer>
    </div>
  );
}
