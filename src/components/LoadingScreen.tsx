"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Elegant incremental ticker
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShow(false), 800); // Wait for transition after reaching 100%
          return 100;
        }
        // Luxury pace: slow start, fast mid, slow end
        const step = prev < 30 ? 1 : prev < 75 ? 4 : 2;
        return Math.min(prev + step, 100);
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FAFAF8]"
        >
          {/* Layered Soft Luxury Background Motion */}
          <motion.div
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 0.3,
              transition: { duration: 4, ease: "easeOut" } 
            }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.12)_0%,rgba(250,250,248,0)_70%)]"
          />

          <div className="relative flex flex-col items-center text-center px-6 max-w-md w-full">
            {/* Elegant SVG Self-Drawing Logo */}
            <div className="w-24 h-24 mb-8 relative">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                {/* Outward crescent representing the aura */}
                <motion.path
                  d="M 50 15 C 30 15, 15 30, 15 50 C 15 70, 30 85, 50 85"
                  stroke="#C5A880"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ 
                    pathLength: 1, 
                    opacity: 0.8,
                    transition: { duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.2 } 
                  }}
                />
                {/* Complementary crescent forming connection */}
                <motion.path
                  d="M 50 15 C 70 15, 85 30, 85 50 C 85 70, 70 85, 50 85"
                  stroke="#6B8A84"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ 
                    pathLength: 1, 
                    opacity: 0.6,
                    transition: { duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 } 
                  }}
                />
                {/* Golden Core Emblem */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="14"
                  stroke="#C5A880"
                  strokeWidth="2"
                  fill="#FAFAF8"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ 
                    scale: 1, 
                    opacity: 1,
                    transition: { duration: 1.5, ease: [0.34, 1.56, 0.64, 1], delay: 1.2 } 
                  }}
                />
              </svg>
            </div>

            {/* Premium Typography Reveal */}
            <div className="overflow-hidden mb-2">
              <motion.h1 
                initial={{ y: 40 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
                className="text-4xl font-light tracking-[0.4em] text-[#1C1E21] uppercase font-serif"
              >
                A U R A
              </motion.h1>
            </div>

            <div className="overflow-hidden mb-12">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 0.5 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.9 }}
                className="text-[10px] tracking-[0.6em] text-[#4D6474] uppercase font-sans font-medium"
              >
                Private Matchmaking
              </motion.p>
            </div>

            {/* Elegant Numerical Loader and Progress Line */}
            <div className="w-48 relative flex flex-col items-center">
              {/* Progress Line */}
              <div className="h-[1.5px] w-full bg-[#E9EEF2] rounded-full overflow-hidden mb-3">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "easeInOut" }}
                  className="h-full bg-gradient-to-r from-[#C5A880] to-[#6B8A84]"
                />
              </div>

              {/* Ticking Percentage Counter */}
              <motion.span 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-xs font-mono font-light tracking-widest text-[#617A92]"
              >
                {progress.toString().padStart(3, "0")} / 100
              </motion.span>
            </div>

            {/* Luxury Brand Statement tag */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              transition={{ delay: 1.6, duration: 1 }}
              className="absolute bottom-12 text-[9px] tracking-[0.45em] text-[#617A92] uppercase"
            >
              London &bull; Paris &bull; New York
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
