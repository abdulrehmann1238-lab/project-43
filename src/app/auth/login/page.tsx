"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Mail, Star, ShieldCheck, ArrowRight, UserCheck } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function LoginPage() {
  const router = useRouter();
  const { updateCurrentUser, logAction, triggerConfetti } = useDemo();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState<"user" | "admin" | "partner">("user");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    logAction(`User attempting credential login for: ${email || "demo-account"}`, "info");
    
    setTimeout(() => {
      setIsLoading(false);
      triggerConfetti();
      if (role === "admin") {
        logAction("Admin session started", "success");
        router.push("/admin");
      } else {
        logAction("User dashboard session started", "success");
        router.push("/dashboard");
      }
    }, 1200);
  };

  const autofillRole = (selectedRole: "user" | "admin" | "partner") => {
    setRole(selectedRole);
    if (selectedRole === "user") {
      setEmail("alexander.thorne@aura-luxe.com");
      setPassword("********");
      updateCurrentUser({ name: "Alexander Thorne", verified: "verified", membership: "vip" });
    } else if (selectedRole === "partner") {
      setEmail("isabella.vance@vance-art.com");
      setPassword("********");
      updateCurrentUser({ name: "Isabella Vance", verified: "verified", membership: "vip" });
    } else {
      setEmail("system.director@aura-security.com");
      setPassword("********");
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center py-12 px-6 font-sans relative overflow-hidden">
      {/* Soft Luxury Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,168,128,0.08)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        {/* Brand Logo Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-8 h-8 rounded-full border border-[#C5A880] flex items-center justify-center bg-white shadow-sm group-hover:border-[#6B8A84] transition-all">
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84] opacity-85" />
            </div>
            <span className="font-serif text-lg tracking-[0.25em] text-[#1C1E21] uppercase">AURA</span>
          </Link>
          <h2 className="text-2xl font-light font-serif text-[#1C1E21] tracking-tight">
            Sign In to the Circle
          </h2>
          <p className="text-xs text-[#617A92] font-light mt-2 uppercase tracking-widest">
            Discretion & Security Guaranteed
          </p>
        </div>

        {/* Login Container */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-sm border border-[#DCE5EC] p-8 shadow-xl"
        >
          {/* Demo Autofills Section (Critical for Client Review) */}
          <div className="mb-8">
            <span className="text-[10px] font-semibold tracking-wider text-[#C5A880] uppercase block mb-3">
              One-Click Demo Roles
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => autofillRole("user")}
                className={`py-2 px-1 text-[9px] tracking-widest font-semibold uppercase rounded-sm border text-center transition-all ${
                  role === "user" && email.includes("alexander")
                    ? "bg-[#1C1E21] border-[#1C1E21] text-white"
                    : "bg-[#F5F5F3] border-[#DCE5EC] text-[#617A92] hover:bg-[#E9EEF2]"
                }`}
              >
                Alexander (User)
              </button>
              <button
                type="button"
                onClick={() => autofillRole("partner")}
                className={`py-2 px-1 text-[9px] tracking-widest font-semibold uppercase rounded-sm border text-center transition-all ${
                  role === "partner"
                    ? "bg-[#1C1E21] border-[#1C1E21] text-white"
                    : "bg-[#F5F5F3] border-[#DCE5EC] text-[#617A92] hover:bg-[#E9EEF2]"
                }`}
              >
                Isabella (Partner)
              </button>
              <button
                type="button"
                onClick={() => autofillRole("admin")}
                className={`py-2 px-1 text-[9px] tracking-widest font-semibold uppercase rounded-sm border text-center transition-all ${
                  role === "admin"
                    ? "bg-[#1C1E21] border-[#1C1E21] text-white"
                    : "bg-[#F5F5F3] border-[#DCE5EC] text-[#617A92] hover:bg-[#E9EEF2]"
                }`}
              >
                Administrator
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Field */}
            <div>
              <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                Aura Member Email
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#617A92]">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  type="email"
                  required
                  placeholder="name@exclusive.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none transition-all text-[#1C1E21]"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block">
                  Security Passkey
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-[10px] tracking-widest font-semibold uppercase text-[#C5A880] hover:text-[#1C1E21] transition-colors"
                >
                  Forgot Code?
                </Link>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#617A92]">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none transition-all text-[#1C1E21]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-4 bg-[#1C1E21] hover:bg-[#C5A880] disabled:bg-slate-400 text-[#FAFAF8] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Verify Credentials
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Prompt to register */}
          <div className="mt-8 pt-6 border-t border-[#E9EEF2] text-center">
            <span className="text-xs text-[#617A92] font-light">
              Not a member of the circle yet?{" "}
            </span>
            <Link
              href="/auth/signup"
              className="text-xs font-semibold text-[#C5A880] hover:text-[#1C1E21] transition-colors uppercase tracking-widest"
            >
              Apply Here
            </Link>
          </div>
        </motion.div>

        {/* Return Home Link */}
        <div className="text-center mt-6">
          <Link 
            href="/" 
            className="text-[10px] tracking-widest font-medium text-[#617A92] hover:text-[#1C1E21] transition-colors uppercase"
          >
            &larr; Return to Editorial Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
