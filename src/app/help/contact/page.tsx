"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Send, CheckCircle2, ArrowRight } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function ContactSupportPage() {
  const router = useRouter();
  const { logAction, triggerConfetti } = useDemo();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("profile");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    logAction(`Support inquiry created: [Subject: ${subject}] from ${name} (${email})`, "info");

    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      triggerConfetti();
      logAction(`SUPPORT CONCIERGE: New ticket logged from ${email}`, "success");
    }, 1000);
  };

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
          <Link href="/help" className="text-xs font-semibold uppercase tracking-widest text-[#617A92] hover:text-[#1C1E21] transition-colors">
            Exit
          </Link>
        </div>
      </header>

      <main className="max-w-md mx-auto px-6 py-20 flex-grow w-full relative z-10 flex flex-col justify-center">
        {!submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-[#DCE5EC] rounded-sm p-8 shadow-xl"
          >
            <span className="text-[10px] tracking-[0.2em] font-semibold text-[#C5A880] uppercase mb-2 block">Direct Concierge</span>
            <h2 className="text-2xl font-light font-serif text-[#1C1E21] tracking-tight mb-6">
              Inquire Support Case
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Alexander Thorne"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21]"
                />
              </div>

              <div>
                <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="alexander@exclusive.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21]"
                />
              </div>

              <div>
                <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">
                  Topic Category
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] rounded-sm outline-none text-[#1C1E21] cursor-pointer"
                >
                  <option value="profile">Profile Verification Audit</option>
                  <option value="billing">VIP Subscription Billing</option>
                  <option value="security">Security / Block user concerns</option>
                  <option value="technical">Technical alignment error</option>
                </select>
              </div>

              <div>
                <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">
                  Detailed Description
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Explain your alignment query or security concern..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21] resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 bg-[#1C1E21] hover:bg-[#6B8A84] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    Dispatch Case Request
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        ) : (
          <motion.div
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            className="bg-white border border-[#DCE5EC] rounded-sm p-8 text-center shadow-xl"
          >
            <div className="w-12 h-12 rounded-full bg-[#E9F4F0] text-[#6B8A84] flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-light text-[#1C1E21] mb-2">Inquiry Dispatched</h3>
            <p className="text-xs text-[#617A92] font-light leading-relaxed mb-8 max-w-xs mx-auto">
              Your support ticket has been compiled and logged in our system. A concierge manager will reach out within 2 hours.
            </p>
            <button
              onClick={() => router.push("/")}
              className="text-xs font-semibold tracking-widest uppercase text-white bg-[#1C1E21] hover:bg-[#C5A880] px-6 py-3.5 rounded-sm transition-all shadow-sm w-full flex items-center justify-center gap-2 cursor-pointer"
            >
              Return Home
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </main>

      <footer className="border-t border-[#E9EEF2] py-8 text-center text-[9px] text-[#617A92] uppercase tracking-[0.3em]">
        Aura Support Desk &bull; London, UK
      </footer>
    </div>
  );
}
