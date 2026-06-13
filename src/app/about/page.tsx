"use client";

import React from "react";
import Link from "next/link";
import { Star, ShieldCheck, Heart, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1E21] font-sans flex flex-col justify-between">
      {/* Header */}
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

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-20 flex-grow w-full space-y-20">
        {/* Intro */}
        <section className="text-center max-w-2xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">The Philosophy</span>
          <h1 className="text-4xl font-light font-serif text-[#1C1E21] tracking-tight mb-6">
            Connecting the Discerning
          </h1>
          <p className="text-sm text-[#617A92] font-light leading-relaxed">
            Aura was founded in response to the fragmentation of modern dating. We believe that true alignment requires visual elegance, identity validation, and offline engagement.
          </p>
        </section>

        {/* Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#E9EEF2] flex items-center justify-center text-[#6B8A84]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-light">Double-Blind Authentication</h3>
            <p className="text-xs text-[#617A92] leading-relaxed font-light">
              We audit all membership applications for professional alignment and background integrity. Rest assured that who you connect with is fully validated.
            </p>
          </div>

          <div className="space-y-4">
            <div className="w-10 h-10 rounded-full bg-[#E9EEF2] flex items-center justify-center text-[#C5A880]">
              <Star className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-xl font-light">Human Curated Matchmaking</h3>
            <p className="text-xs text-[#617A92] leading-relaxed font-light">
              While our algorithm handles initial metrics, our team of directors manually reviews alignment cards before dispatching weekly selections.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#F5F5F3] border border-[#E9EEF2] rounded-sm p-8 sm:p-12 text-center max-w-2xl mx-auto">
          <h3 className="font-serif text-2xl font-light text-[#1C1E21] mb-4">Are you ready to align?</h3>
          <p className="text-xs text-[#617A92] font-light leading-relaxed mb-8 max-w-sm mx-auto">
            Apply today to join our exclusive network. Applications are evaluated weekly by our committee.
          </p>
          <Link
            href="/auth/signup"
            className="inline-flex items-center gap-3 text-xs tracking-widest font-semibold text-white bg-[#1C1E21] hover:bg-[#C5A880] px-8 py-4 rounded-sm uppercase transition-all shadow-md"
          >
            Apply for Membership
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E9EEF2] py-8 text-center text-[9px] text-[#617A92] uppercase tracking-[0.3em]">
        Aura Global Operations &bull; London, UK
      </footer>
    </div>
  );
}
