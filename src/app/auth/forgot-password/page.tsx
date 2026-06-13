"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Mail, ShieldAlert, Key, CheckCircle, ArrowRight } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { logAction, triggerConfetti } = useDemo();
  const [email, setEmail] = useState("");
  const [step, setStep] = useState<"request" | "reset_demo">("request");
  const [newPassword, setNewPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendLink = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    logAction(`Recovery code requested for: ${email}`, "info");

    setTimeout(() => {
      setIsLoading(false);
      setStep("reset_demo");
      logAction(`Simulated password reset email sent to: ${email}`, "success");
    }, 1000);
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    logAction(`Passkey updated successfully for ${email}`, "success");

    setTimeout(() => {
      setIsLoading(false);
      triggerConfetti();
      router.push("/auth/login");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex items-center justify-center py-12 px-6 font-sans relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,168,128,0.06)_0%,transparent_50%)] pointer-events-none" />

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-4 group">
            <div className="w-8 h-8 rounded-full border border-[#C5A880] flex items-center justify-center bg-white shadow-sm group-hover:border-[#6B8A84] transition-all">
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84] opacity-85" />
            </div>
            <span className="font-serif text-lg tracking-[0.25em] text-[#1C1E21] uppercase">AURA</span>
          </Link>
          <h2 className="text-2xl font-light font-serif text-[#1C1E21] tracking-tight">
            Security Recovery
          </h2>
          <p className="text-xs text-[#617A92] font-light mt-2 uppercase tracking-widest">
            Aura Encryption Access
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-sm border border-[#DCE5EC] p-8 shadow-xl"
        >
          {step === "request" ? (
            <form onSubmit={handleSendLink} className="space-y-5">
              <p className="text-xs text-[#617A92] font-light leading-relaxed mb-4">
                Enter the email address registered with your Aura profile. We will dispatch a encrypted recovery connection.
              </p>

              <div>
                <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                  Registered Email Address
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

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-[#1C1E21] hover:bg-[#C5A880] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Send Recovery Code
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleResetPassword} className="space-y-5">
              {/* Alert message indicating simulated receipt */}
              <div className="p-4 bg-[#F8F7F4] border border-[#C5A880]/30 rounded-sm text-xs text-[#617A92] leading-relaxed flex gap-3 mb-4">
                <CheckCircle className="w-5 h-5 text-[#6B8A84] flex-shrink-0" />
                <div>
                  <strong className="text-[#1C1E21] font-semibold">Demo Simulation Notice:</strong>
                  <p className="mt-1">
                    An email was dispatched to <span className="text-[#C5A880] font-medium">{email}</span>. Since this is a live demo, you can directly set your new password below:
                  </p>
                </div>
              </div>

              <div>
                <label className="text-[10px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">
                  New Passkey / Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#617A92]">
                    <Key className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="Minimum 8 characters"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3.5 text-sm bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none transition-all text-[#1C1E21]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-[#6B8A84] hover:bg-[#1C1E21] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Reset & Login
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          <div className="mt-8 pt-6 border-t border-[#E9EEF2] text-center">
            <Link
              href="/auth/login"
              className="text-xs font-semibold text-[#617A92] hover:text-[#1C1E21] transition-colors uppercase tracking-widest"
            >
              Back to Login
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
