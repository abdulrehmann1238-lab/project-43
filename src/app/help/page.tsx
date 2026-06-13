"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, HelpCircle } from "lucide-react";

export default function HelpPage() {
  const [search, setSearch] = useState("");

  const faqs = [
    { q: "How are matching percentages calculated?", a: "We analyze compatibility matrices spanning 5 core areas: Values, Lifestyle Rhythms, Creative/Art Alignment, Geographical Mobility, and Personality Temperaments." },
    { q: "How does the double-blind verification work?", a: "Aura's security board audits identity papers and background certificates. Neither party knows details about the check until alignment approval is finalized." },
    { q: "Can I suspend or disable my account?", a: "Yes. In Account Settings, you can choose to Hide Profile (removes you from discover lists), Disable Account (suspends all activity), or permanently Delete Account." },
    { q: "Is there an offline salon entry requirement?", a: "Yes, RSVPs to physical salons (dinners, retreats) are exclusively vetted. VIP cardholders receive prioritised reservations." }
  ];

  const filteredFaqs = faqs.filter(f => f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase()));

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

      <main className="max-w-4xl mx-auto px-6 py-20 flex-grow w-full space-y-12">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">Knowledge Base</span>
          <h1 className="text-4xl font-light font-serif text-[#1C1E21] tracking-tight mb-4">
            Help Center
          </h1>
          <p className="text-sm text-[#617A92] font-light leading-relaxed">
            Search our curated guide directory or contact our bespoke concierge desk.
          </p>
        </div>

        {/* Search bar simulation */}
        <div className="relative max-w-md mx-auto">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#617A92]">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search matching procedures, settings, verification..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3.5 text-xs bg-[#F5F5F3] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none transition-all text-[#1C1E21]"
          />
        </div>

        {/* FAQ list */}
        <div className="space-y-6 max-w-2xl mx-auto">
          {filteredFaqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm">
              <h3 className="font-serif text-base font-light text-[#1C1E21] mb-2 flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-[#C5A880] flex-shrink-0 mt-0.5" />
                {faq.q}
              </h3>
              <p className="text-xs text-[#617A92] font-light leading-relaxed pl-8">{faq.a}</p>
            </div>
          ))}
        </div>

        {/* Support contact card */}
        <div className="bg-[#F5F5F3] border border-[#E9EEF2] rounded-sm p-8 text-center max-w-xl mx-auto">
          <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-2">Need Bespoke Support?</h3>
          <p className="text-xs text-[#617A92] font-light mb-6">
            If your query requires custom configuration or human mediation, open a support ticket.
          </p>
          <Link
            href="/help/contact"
            className="inline-flex items-center gap-2 text-xs tracking-widest font-semibold text-white bg-[#1C1E21] hover:bg-[#6B8A84] px-6 py-3.5 rounded-sm uppercase transition-all shadow-md"
          >
            Contact Support Concierge
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      <footer className="border-t border-[#E9EEF2] py-8 text-center text-[9px] text-[#617A92] uppercase tracking-[0.3em]">
        Aura Support Desk &bull; London, UK
      </footer>
    </div>
  );
}
