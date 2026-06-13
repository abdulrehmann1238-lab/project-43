"use client";

import React from "react";
import Link from "next/link";

export default function PrivacyPage() {
  const sections = [
    { title: "1. Zero Data Leak Guarantee", desc: "Aura does not index user profiles on search engines. Your details are accessible only by verified, active members of your preferred matching settings." },
    { title: "2. Photo Obfuscation Option", desc: "You have the ability to toggle profile obfuscation. The system will apply a soft artistic blur to your portrait gallery until you approve a connection request." },
    { title: "3. Background Audit Erasure", desc: "Identity checks are performed by an external double-blind trust provider. Once passed, all scan telemetry is permanently purged from system logs." },
    { title: "4. Account Deletion Cycle", desc: "When you choose to delete your account, all match lists, messaging archives, and verification states are immediately deleted from production within 3 seconds." }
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

      <main className="max-w-4xl mx-auto px-6 py-20 flex-grow w-full">
        <span className="text-[10px] tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">Discretion Code</span>
        <h1 className="text-4xl font-light font-serif text-[#1C1E21] tracking-tight mb-6">
          Privacy & Obfuscation Protocols
        </h1>
        <p className="text-sm text-[#617A92] font-light leading-relaxed mb-12 max-w-xl">
          Learn how Aura protects identity integrity, records message streams securely, and ensures complete anonymity across coordinates.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Index sidebar */}
          <div className="md:col-span-4 hidden md:block">
            <div className="sticky top-28 space-y-4">
              <span className="text-[9px] tracking-[0.2em] uppercase font-semibold text-[#617A92] block mb-4">Privacy Chapters</span>
              {sections.map((s, i) => (
                <a 
                  key={i} 
                  href={`#chapter-${i + 1}`} 
                  className="text-xs text-[#617A92] hover:text-[#1C1E21] block transition-colors border-l border-[#DCE5EC] pl-4 py-1 hover:border-[#C5A880]"
                >
                  {s.title.split(". ")[1]}
                </a>
              ))}
            </div>
          </div>

          {/* Actual content */}
          <div className="md:col-span-8 space-y-12">
            {sections.map((s, i) => (
              <section key={i} id={`chapter-${i + 1}`} className="scroll-mt-28">
                <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-3">{s.title}</h3>
                <p className="text-sm text-[#617A92] font-light leading-relaxed">{s.desc}</p>
                <div className="h-[1px] bg-[#E9EEF2] mt-8" />
              </section>
            ))}
          </div>
        </div>
      </main>

      <footer className="border-t border-[#E9EEF2] py-8 text-center text-[9px] text-[#617A92] uppercase tracking-[0.3em]">
        Aura Compliance Director &bull; London, UK
      </footer>
    </div>
  );
}
