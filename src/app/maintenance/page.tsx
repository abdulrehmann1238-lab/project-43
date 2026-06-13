"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lock, Compass } from "lucide-react";

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1E21] flex flex-col justify-between p-6 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(107,138,132,0.04)_0%,transparent_60%)] pointer-events-none" />

      {/* Header */}
      <div className="max-w-7xl mx-auto w-full flex items-center pt-4 justify-center relative z-10">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full border border-[#C5A880] flex items-center justify-center bg-white">
            <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84]" />
          </div>
          <span className="font-serif text-lg tracking-[0.25em] text-[#1C1E21] uppercase">AURA</span>
        </Link>
      </div>

      {/* Middle Card */}
      <div className="max-w-md mx-auto text-center relative z-10 my-auto flex flex-col items-center">
        <div className="w-16 h-16 rounded-full bg-[#E9EEF2] flex items-center justify-center mb-8 text-[#C5A880]">
          <Lock className="w-6 h-6" />
        </div>

        <span className="text-[10px] tracking-[0.3em] font-semibold text-[#617A92] uppercase mb-4">Network Status</span>
        <h1 className="text-3xl font-light font-serif text-[#1C1E21] tracking-tight mb-4">
          Scheduled Node Alignment
        </h1>
        <p className="text-xs text-[#617A92] font-light leading-relaxed mb-8 max-w-sm mx-auto">
          We are currently upgrading our security databases and matching clusters to ensure faster, double-blind alignments. Estimated recovery time is 45 minutes.
        </p>

        <div className="flex justify-center gap-8 mb-8 text-left">
          <div>
            <p className="text-xl font-light text-[#C5A880] font-serif">45m</p>
            <p className="text-[8px] tracking-widest text-[#617A92] uppercase font-semibold">Remaining</p>
          </div>
          <div className="w-[1px] bg-[#DCE5EC]" />
          <div>
            <p className="text-xl font-light text-[#6B8A84] font-serif">100%</p>
            <p className="text-[8px] tracking-widest text-[#617A92] uppercase font-semibold">Security</p>
          </div>
        </div>

        <Link
          href="/"
          className="text-xs tracking-widest font-semibold text-white bg-[#1C1E21] hover:bg-[#C5A880] px-8 py-4 rounded-sm uppercase transition-all shadow-md"
        >
          Check Homepage Status
        </Link>
      </div>

      {/* Footer */}
      <div className="text-center relative z-10 text-[9px] text-[#617A92] uppercase tracking-[0.3em]">
        London Node 4 &bull; Maintenance Protocol
      </div>
    </div>
  );
}
