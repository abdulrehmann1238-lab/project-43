"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1E21] flex flex-col justify-between p-6 font-sans relative overflow-hidden">
      {/* Background graphic */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.05)_0%,transparent_60%)] pointer-events-none" />

      {/* Header logo */}
      <div className="max-w-7xl mx-auto w-full flex items-center pt-4 justify-center relative z-10">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full border border-[#C5A880] flex items-center justify-center bg-white shadow-sm group-hover:border-[#6B8A84] transition-all">
            <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84] opacity-85" />
          </div>
          <span className="font-serif text-lg tracking-[0.25em] text-[#1C1E21] uppercase">AURA</span>
        </Link>
      </div>

      {/* Middle Card */}
      <div className="max-w-md mx-auto text-center relative z-10 my-auto flex flex-col items-center">
        {/* Animated concentric circles */}
        <div className="w-32 h-32 relative mb-10 flex items-center justify-center">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            className="absolute inset-0 border border-dashed border-[#C5A880]/30 rounded-full"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 15, ease: "linear", repeat: Infinity }}
            className="absolute inset-4 border border-dashed border-[#6B8A84]/30 rounded-full"
          />
          <Compass className="w-10 h-10 text-[#C5A880]" />
        </div>

        <span className="text-[10px] tracking-[0.3em] font-semibold text-[#617A92] uppercase mb-4">Error 404</span>
        <h1 className="text-3xl font-light font-serif text-[#1C1E21] tracking-tight mb-4">
          Alignment Interrupted
        </h1>
        <p className="text-xs text-[#617A92] font-light leading-relaxed mb-8 max-w-xs">
          The requested coordinate or member profile page has either private visibility restrictions or does not exist in the circle.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <Link
            href="/"
            className="text-xs tracking-widest font-semibold text-white bg-[#1C1E21] hover:bg-[#C5A880] px-6 py-4 rounded-sm uppercase text-center flex-grow transition-colors shadow-sm"
          >
            Return to Homepage
          </Link>
          <Link
            href="/dashboard"
            className="text-xs tracking-widest font-semibold text-[#4D6474] border border-[#DCE5EC] hover:bg-[#F5F5F3] px-6 py-4 rounded-sm uppercase text-center flex-grow transition-colors"
          >
            Enter Demo Platform
          </Link>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="text-center relative z-10 text-[9px] text-[#617A92] uppercase tracking-[0.3em] pb-4">
        Aura Encryption Network &bull; Secured Nodes
      </div>
    </div>
  );
}
