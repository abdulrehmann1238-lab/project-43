"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Star, Shield, ArrowRight, CheckCircle2 } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function SignupPage() {
  const router = useRouter();
  const { logAction } = useDemo();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("female");
  const [seeking, setSeeking] = useState("male");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) return;
    setIsLoading(true);
    logAction(`User initiated registration for: ${name} (${email})`, "info");
    
    setTimeout(() => {
      setIsLoading(false);
      logAction("Registration completed. Entering Onboarding Wizard.", "success");
      router.push("/onboarding");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center py-12 px-6 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(107,138,132,0.06)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-8 h-8 rounded-full border border-[#C5A880] flex items-center justify-center bg-white shadow-sm group-hover:border-[#6B8A84] transition-all">
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84] opacity-85" />
            </div>
            <span className="font-serif text-lg tracking-[0.25em] text-[#1C1E21] uppercase">AURA</span>
          </Link>
          <h2 className="text-2xl font-light font-serif text-[#1C1E21] tracking-tight">
            Apply for Aura Membership
          </h2>
          <p className="text-xs text-[#617A92] font-light mt-2 uppercase tracking-widest">
            A Double-Blind Curated Network
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-sm border border-[#DCE5EC] p-8 shadow-xl"
        >
          <form onSubmit={handleSignup} className="space-y-5">
            {/* Name */}
            <div>
              <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="E.g. Alexander Thorne"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none transition-all text-[#1C1E21]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                Secure Email Address
              </label>
              <input
                type="email"
                required
                placeholder="name@exclusive.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none transition-all text-[#1C1E21]"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                Create Security Passkey
              </label>
              <input
                type="password"
                required
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none transition-all text-[#1C1E21]"
              />
            </div>

            {/* Gender preferences */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                  I Identify As
                </label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-3 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] rounded-sm outline-none text-[#1C1E21] cursor-pointer"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="nonbinary">Non-Binary</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                  Seeking Match
                </label>
                <select
                  value={seeking}
                  onChange={(e) => setSeeking(e.target.value)}
                  className="w-full px-3 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] rounded-sm outline-none text-[#1C1E21] cursor-pointer"
                >
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="all">Flexible</option>
                </select>
              </div>
            </div>

            {/* Discretion Agreement checkbox */}
            <div className="flex items-start gap-3 pt-2">
              <input
                type="checkbox"
                id="terms"
                required
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="w-4 h-4 mt-0.5 border-[#DCE5EC] rounded-sm cursor-pointer accent-[#C5A880]"
              />
              <label htmlFor="terms" className="text-xs text-[#617A92] font-light leading-relaxed select-none cursor-pointer">
                I agree to the <Link href="/terms" className="text-[#C5A880] hover:underline">Discretion Code</Link> and understand that membership requires identity validation.
              </label>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || !termsAccepted}
              className="w-full py-4 bg-[#1C1E21] hover:bg-[#6B8A84] disabled:bg-slate-400 text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Begin Questionnaire
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#E9EEF2] text-center">
            <span className="text-xs text-[#617A92] font-light">
              Already an approved member?{" "}
            </span>
            <Link
              href="/auth/login"
              className="text-xs font-semibold text-[#C5A880] hover:text-[#1C1E21] transition-colors uppercase tracking-widest"
            >
              Log In
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
