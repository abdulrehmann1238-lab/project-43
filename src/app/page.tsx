"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Star, Heart, Compass, Calendar, ShieldCheck, Play, ChevronRight } from "lucide-react";
import { LoadingScreen } from "@/components/LoadingScreen";
import { useDemo } from "@/context/DemoContext";

export default function Homepage() {
  const { triggerConfetti } = useDemo();
  const [activeQuizStep, setActiveQuizStep] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showQuizResult, setShowQuizResult] = useState(false);
  const [membershipToggle, setMembershipToggle] = useState<"monthly" | "annual">("annual");

  const quizQuestions = [
    {
      q: "Which environment aligns with your ideal evening?",
      options: [
        { text: "Private gallery opening & wine curation", score: 25 },
        { text: "Piano recital & candlelit conservatory dinner", score: 25 },
        { text: "Quiet seaside chalet with vinyl records playing", score: 20 },
        { text: "Exclusive culinary salon discussing tech trends", score: 15 }
      ]
    },
    {
      q: "What defines compatibility in your eyes?",
      options: [
        { text: "Aligned core values & intellectual curiosity", score: 25 },
        { text: "Creative lifestyle overlap & shared aesthetics", score: 25 },
        { text: "Sailing & exploring remote wellness archipelagos", score: 20 },
        { text: "Supporting each other's global business vision", score: 15 }
      ]
    },
    {
      q: "Select your preferred relationship focus:",
      options: [
        { text: "Long-term partnership with creative synergy", score: 25 },
        { text: "Shared lifestyle milestones & legacy curation", score: 25 },
        { text: "Inspirational travel & adventurous exploration", score: 20 },
        { text: "Deep companionship without borders", score: 15 }
      ]
    },
    {
      q: "What is your primary lifestyle priority?",
      options: [
        { text: "Mindfulness, meditation, & organic slow-living", score: 25 },
        { text: "Active sports, yachting, & weekend skiing", score: 25 },
        { text: "Curating rare timepieces & contemporary art", score: 20 },
        { text: "Philanthropic community board participation", score: 15 }
      ]
    }
  ];

  const handleQuizAnswer = (score: number) => {
    const nextScore = quizScore + score;
    setQuizScore(nextScore);
    if (activeQuizStep < quizQuestions.length - 1) {
      setActiveQuizStep(prev => prev + 1);
    } else {
      setShowQuizResult(true);
      triggerConfetti();
    }
  };

  const resetQuiz = () => {
    setActiveQuizStep(0);
    setQuizScore(0);
    setShowQuizResult(false);
  };

  // Parallax Scroll logic for cinematic feel
  const { scrollYProgress } = useScroll();
  const heroImageScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.05]);
  const heroImageTranslateY = useTransform(scrollYProgress, [0, 0.5], [0, 50]);

  return (
    <div className="relative min-h-screen bg-[#FAFAF8] text-[#1C1E21] overflow-x-hidden font-sans">
      {/* Brand Loading Intro */}
      <LoadingScreen />

      {/* Global Navigation Bar */}
      <header className="sticky top-0 z-50 w-full bg-[#FAFAF8]/85 backdrop-blur-md border-b border-[#E9EEF2] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            {/* Logo Emblem */}
            <div className="w-9 h-9 rounded-full border border-[#C5A880] flex items-center justify-center bg-white shadow-sm transition-all duration-300 group-hover:border-[#6B8A84]">
              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84] opacity-80" />
            </div>
            <span className="font-serif text-xl font-light tracking-[0.25em] text-[#1C1E21] group-hover:text-[#C5A880] transition-colors">
              AURA
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.2em] font-medium text-[#4D6474] uppercase">
            <Link href="/about" className="hover:text-[#C5A880] transition-colors">The Philosophy</Link>
            <Link href="/stories" className="hover:text-[#C5A880] transition-colors">Success Stories</Link>
            <Link href="/blog" className="hover:text-[#C5A880] transition-colors">Journal</Link>
            <Link href="/help" className="hover:text-[#C5A880] transition-colors">Help Center</Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Link 
              href="/auth/login" 
              className="text-xs tracking-[0.15em] font-medium text-[#4D6474] hover:text-[#C5A880] transition-colors uppercase px-4 py-2"
            >
              Sign In
            </Link>
            <Link 
              href="/auth/signup" 
              className="text-xs tracking-[0.15em] font-medium text-[#FAFAF8] bg-[#1C1E21] hover:bg-[#C5A880] transition-all duration-300 uppercase px-5 py-3 rounded-sm shadow-sm"
            >
              Apply
            </Link>
          </div>
        </div>
      </header>

      {/* Cinematic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-10 pb-20 px-6 border-b border-[#E9EEF2]">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 flex flex-col items-start relative z-10">
            {/* Elegant Luxury Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#DCE5EC] bg-[#F5F5F3] text-[10px] tracking-[0.25em] font-semibold text-[#617A92] uppercase mb-8 shadow-sm"
            >
              <Star className="w-3 h-3 text-[#C5A880] fill-current" />
              Invitation Only Membership
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-light tracking-tight leading-[1.1] text-[#1C1E21] font-serif mb-6"
            >
              Designed for <br />
              <span className="italic text-[#6B8A84]">rare alignments.</span>
            </motion.h1>

            {/* Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="text-base sm:text-lg text-[#617A92] font-light leading-relaxed mb-10 max-w-xl"
            >
              Aura is a private matchmaking circle for high-caliber individuals seeking connection anchored in shared values, lifestyle design, and creative chemistry.
            </motion.p>

            {/* Call to Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
            >
              <Link 
                href="/onboarding" 
                className="flex items-center justify-center gap-3 text-xs tracking-[0.2em] font-semibold text-[#FAFAF8] bg-[#1C1E21] hover:bg-[#C5A880] transition-luxury uppercase px-8 py-5 rounded-sm shadow-md"
              >
                Apply for Membership
                <ArrowRight className="w-4 h-4" />
              </Link>
              
              <Link 
                href="/dashboard" 
                className="flex items-center justify-center gap-3 text-xs tracking-[0.2em] font-semibold text-[#1C1E21] border border-[#DCE5EC] hover:border-[#6B8A84] hover:bg-[#F8F7F4] bg-white transition-luxury uppercase px-8 py-5 rounded-sm shadow-sm"
              >
                Enter Demo Platform
                <Compass className="w-4 h-4 text-[#6B8A84]" />
              </Link>
            </motion.div>

            {/* Luxury stats */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-[#E9EEF2] w-full"
            >
              <div>
                <p className="text-2xl font-light font-serif text-[#C5A880]">94%</p>
                <p className="text-[10px] tracking-[0.15em] uppercase text-[#617A92]">Alignment Rate</p>
              </div>
              <div>
                <p className="text-2xl font-light font-serif text-[#6B8A84]">1:1</p>
                <p className="text-[10px] tracking-[0.15em] uppercase text-[#617A92]">Curated Curation</p>
              </div>
              <div>
                <p className="text-2xl font-light font-serif text-[#4D6474]">18k+</p>
                <p className="text-[10px] tracking-[0.15em] uppercase text-[#617A92]">Discerning Members</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Media */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            {/* Cinematic layered photo layout */}
            <motion.div 
              style={{ scale: heroImageScale, y: heroImageTranslateY }}
              className="relative w-full aspect-[4/5] sm:aspect-[3/4] max-w-md rounded-sm overflow-hidden shadow-2xl bg-[#F5F5F3]"
            >
              {/* Overlay shading */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1E21]/60 via-transparent to-transparent z-10" />
              <img 
                src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?q=80&w=800&auto=format&fit=crop" 
                alt="Refined Match"
                className="w-full h-full object-cover grayscale-[30%] opacity-90 transition-transform duration-1000 hover:scale-105"
              />

              {/* Float badge in visual frame */}
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white flex justify-between items-end">
                <div>
                  <p className="font-serif text-lg font-light tracking-wide">Isabella & Alexander</p>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-white/70">Matched in Art & Spatial Design</p>
                </div>
                <div className="flex items-center gap-1 bg-white/25 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 text-xs">
                  <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" />
                  <span>98%</span>
                </div>
              </div>
            </motion.div>

            {/* Decorative layout offset frame */}
            <div className="absolute -bottom-4 -right-4 w-full h-full max-w-md border border-[#C5A880]/30 rounded-sm -z-10 pointer-events-none transform translate-x-2 translate-y-2" />
          </div>
        </div>
      </section>

      {/* Interactive Alignment Quiz Widget */}
      <section className="py-24 px-6 bg-[#F8F7F4] border-b border-[#E9EEF2]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">Interactive Alignment</span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight font-serif text-[#1C1E21] mb-6">
            Test Your Compatibility
          </h2>
          <p className="text-sm text-[#617A92] font-light max-w-lg mx-auto mb-12">
            Answer a few luxury lifestyle questions to see how you score against our active directory of high-caliber members.
          </p>

          <div className="bg-white rounded-sm shadow-xl border border-[#DCE5EC] overflow-hidden max-w-2xl mx-auto">
            {/* Header progress bar */}
            <div className="h-1 w-full bg-[#E9EEF2]">
              <div 
                className="h-full bg-[#C5A880] transition-all duration-500" 
                style={{ width: `${((activeQuizStep + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>

            <div className="p-8 sm:p-12 text-left min-h-[340px] flex flex-col justify-between">
              {!showQuizResult ? (
                <>
                  <div>
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#617A92] font-semibold">
                      Question {activeQuizStep + 1} of {quizQuestions.length}
                    </span>
                    <h3 className="text-xl font-light font-serif text-[#1C1E21] mt-4 mb-8 leading-snug">
                      {quizQuestions[activeQuizStep].q}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-3 w-full">
                    {quizQuestions[activeQuizStep].options.map((opt, i) => (
                      <button
                        key={i}
                        onClick={() => handleQuizAnswer(opt.score)}
                        className="group w-full text-left p-4 rounded-sm border border-[#DCE5EC] hover:border-[#6B8A84] hover:bg-[#FAFAF8] text-xs sm:text-sm text-[#4D6474] font-medium transition-luxury flex justify-between items-center"
                      >
                        <span>{opt.text}</span>
                        <ChevronRight className="w-4 h-4 text-[#617A92] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                </>
              ) : (
                <div className="text-center py-6 flex flex-col items-center justify-center flex-grow">
                  <div className="w-16 h-16 rounded-full bg-[#E9F4F0] flex items-center justify-center mb-6">
                    <Heart className="w-8 h-8 text-[#6B8A84] fill-current animate-pulse" />
                  </div>
                  <h3 className="text-2xl font-light font-serif text-[#1C1E21] mb-3">
                    Exceptional Aura Match
                  </h3>
                  <p className="text-sm text-[#617A92] leading-relaxed max-w-md mb-8">
                    Your compatibility factor is <strong className="text-[#C5A880] text-lg font-semibold">{quizScore + 4}%</strong>. You match perfectly with profiles aligned in Fine Arts, Architectural Spacing, and Curated Gastronomy.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-sm justify-center">
                    <Link
                      href="/onboarding"
                      className="text-xs tracking-[0.2em] font-semibold text-[#FAFAF8] bg-[#1C1E21] hover:bg-[#6B8A84] px-6 py-4 rounded-sm uppercase text-center flex-grow transition-colors shadow-sm"
                    >
                      Complete Membership Profile
                    </Link>
                    <button
                      onClick={resetQuiz}
                      className="text-xs tracking-[0.2em] font-semibold text-[#4D6474] border border-[#DCE5EC] hover:bg-[#F5F5F3] px-6 py-4 rounded-sm uppercase text-center transition-colors"
                    >
                      Retake Quiz
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Scroll Storytelling */}
      <section className="py-24 px-6 max-w-7xl mx-auto border-b border-[#E9EEF2]">
        <span className="text-xs tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block text-center">Inside the Network</span>
        <h2 className="text-3xl sm:text-4xl font-light tracking-tight font-serif text-[#1C1E21] text-center mb-16">
          The Elements of Aura Matchmaking
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Card 1 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="p-8 rounded-sm bg-white border border-[#E9EEF2] shadow-sm flex flex-col justify-between aspect-square transition-all duration-300 hover:shadow-xl"
          >
            <Compass className="w-8 h-8 text-[#6B8A84]" />
            <div>
              <h3 className="font-serif text-lg font-light mb-3">Deep Lifestyle Compatibility</h3>
              <p className="text-xs leading-relaxed text-[#617A92] font-light">
                We align candidates by daily rhythms, dietary views, creative pursuits, and geographical mobility rather than superficial algorithms.
              </p>
            </div>
            <span className="text-[10px] tracking-widest text-[#C5A880] uppercase font-semibold">01 / Lifestyle</span>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="p-8 rounded-sm bg-white border border-[#E9EEF2] shadow-sm flex flex-col justify-between aspect-square transition-all duration-300 hover:shadow-xl"
          >
            <ShieldCheck className="w-8 h-8 text-[#C5A880]" />
            <div>
              <h3 className="font-serif text-lg font-light mb-3">Verified Background Circles</h3>
              <p className="text-xs leading-relaxed text-[#617A92] font-light">
                Every member goes through double-blind identity verification and background validation. Premium security is non-negotiable.
              </p>
            </div>
            <span className="text-[10px] tracking-widest text-[#C5A880] uppercase font-semibold">02 / Trust</span>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            whileHover={{ y: -8 }}
            className="p-8 rounded-sm bg-white border border-[#E9EEF2] shadow-sm flex flex-col justify-between aspect-square transition-all duration-300 hover:shadow-xl"
          >
            <Calendar className="w-8 h-8 text-[#617A92]" />
            <div>
              <h3 className="font-serif text-lg font-light mb-3">Exclusive Salons & Gatherings</h3>
              <p className="text-xs leading-relaxed text-[#617A92] font-light">
                Skip standard text chat loops. Connect naturally in private dinners, gallery showcases, and architectural retreats designed for organic spark.
              </p>
            </div>
            <span className="text-[10px] tracking-widest text-[#C5A880] uppercase font-semibold">03 / Connection</span>
          </motion.div>
        </div>
      </section>

      {/* Private Salon Events Preview */}
      <section className="py-24 px-6 bg-[#FAFAF8] border-b border-[#E9EEF2]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">The Calendar</span>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight font-serif text-[#1C1E21]">
                Private Member Gatherings
              </h2>
            </div>
            <p className="text-sm text-[#617A92] font-light max-w-sm mt-4 md:mt-0">
              Access limited to verified members. Our events are curated for dynamic exchange, artistic celebration, and direct acquaintance.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Event 1 */}
            <div className="group flex flex-col sm:flex-row bg-[#F5F5F3] border border-[#E9EEF2] rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-luxury">
              <div className="w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=400&auto=format&fit=crop" 
                  alt="Wine Vernissage"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="w-full sm:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] tracking-widest text-[#6B8A84] uppercase font-semibold">Fine Arts &bull; June 18</span>
                  <h3 className="font-serif text-lg font-light text-[#1C1E21] mt-2 mb-3">Champagne & Vernissage</h3>
                  <p className="text-xs text-[#617A92] font-light leading-relaxed mb-6">
                    Join Art Curator Isabella Vance for an exclusive private viewing inside Kensington. Cello backing, premium Krug, and spatial dialogue.
                  </p>
                </div>
                <Link 
                  href="/dashboard" 
                  className="inline-flex items-center gap-2 text-xs tracking-wider text-[#C5A880] hover:text-[#1C1E21] transition-colors font-medium"
                >
                  View Details & RSVP
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Event 2 */}
            <div className="group flex flex-col sm:flex-row bg-[#F5F5F3] border border-[#E9EEF2] rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-luxury">
              <div className="w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto relative overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=400&auto=format&fit=crop" 
                  alt="Classical Recital Walk"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="w-full sm:w-3/5 p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] tracking-widest text-[#6B8A84] uppercase font-semibold">Chopin recital &bull; June 20</span>
                  <h3 className="font-serif text-lg font-light text-[#1C1E21] mt-2 mb-3">Regent's Park Morning Classical Walk</h3>
                  <p className="text-xs text-[#617A92] font-light leading-relaxed mb-6">
                    A garden retreat. Artisan coffee, custom botanic walks, followed by an intimate piano recital inside the conservatory garden vaults.
                  </p>
                </div>
                <Link 
                  href="/dashboard" 
                  className="inline-flex items-center gap-2 text-xs tracking-wider text-[#C5A880] hover:text-[#1C1E21] transition-colors font-medium"
                >
                  View Details & RSVP
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Membership Tiers */}
      <section className="py-24 px-6 bg-[#F8F7F4] border-b border-[#E9EEF2]">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-4 block">The Investment</span>
          <h2 className="text-3xl sm:text-4xl font-light tracking-tight font-serif text-[#1C1E21] mb-6">
            Membership Access Levels
          </h2>
          <p className="text-sm text-[#617A92] font-light max-w-md mx-auto mb-10">
            Aura is a value-driven ecosystem. We select candidates based on compatibility, with tiers designed to match your relationship goals.
          </p>

          {/* Toggle Monthly/Annual */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#E9EEF2] rounded-full mb-16">
            <button
              onClick={() => setMembershipToggle("monthly")}
              className={`text-[10px] tracking-widest uppercase font-semibold px-4 py-2 rounded-full transition-all ${membershipToggle === "monthly" ? "bg-[#1C1E21] text-white" : "text-[#617A92]"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setMembershipToggle("annual")}
              className={`text-[10px] tracking-widest uppercase font-semibold px-4 py-2 rounded-full transition-all ${membershipToggle === "annual" ? "bg-[#1C1E21] text-white" : "text-[#617A92]"}`}
            >
              Annual (Save 20%)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
            {/* Tier 1 */}
            <div className="bg-white border border-[#E9EEF2] rounded-sm p-8 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-[10px] tracking-widest text-[#617A92] uppercase font-semibold">Standard Alliance</span>
                <h3 className="font-serif text-xl font-light text-[#1C1E21] mt-2 mb-6">Curated Essential</h3>
                <p className="text-2xl font-light font-serif text-[#1C1E21] mb-6">
                  {membershipToggle === "annual" ? "£79" : "£99"}<span className="text-xs font-sans text-[#617A92]"> / month</span>
                </p>
                <div className="h-[1px] bg-[#E9EEF2] mb-6" />
                <ul className="text-xs text-[#617A92] font-light flex flex-col gap-4 mb-8">
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#6B8A84]" /> Verified Profile Directory
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#6B8A84]" /> 5 High-Compatibility Matches/week
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#6B8A84]" /> Text Message Center
                  </li>
                </ul>
              </div>
              <Link
                href="/auth/signup"
                className="w-full text-center text-xs tracking-widest font-semibold text-[#1C1E21] border border-[#DCE5EC] hover:border-[#6B8A84] py-4 rounded-sm uppercase transition-all shadow-sm"
              >
                Apply Essential
              </Link>
            </div>

            {/* Tier 2 (Highlighted/VIP) */}
            <div className="bg-white border-2 border-[#C5A880] rounded-sm p-8 flex flex-col justify-between shadow-lg relative transform lg:scale-105">
              <span className="absolute -top-3.5 left-6 bg-[#C5A880] text-[#FAFAF8] text-[8px] tracking-[0.25em] font-semibold px-3 py-1 uppercase rounded-full">
                Most Chosen
              </span>
              <div>
                <span className="text-[10px] tracking-widest text-[#C5A880] uppercase font-semibold">VIP Salon Access</span>
                <h3 className="font-serif text-xl font-light text-[#1C1E21] mt-2 mb-6">Aura Luxe VIP</h3>
                <p className="text-2xl font-light font-serif text-[#1C1E21] mb-6">
                  {membershipToggle === "annual" ? "£149" : "£189"}<span className="text-xs font-sans text-[#617A92]"> / month</span>
                </p>
                <div className="h-[1px] bg-[#E9EEF2] mb-6" />
                <ul className="text-xs text-[#617A92] font-light flex flex-col gap-4 mb-8">
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Unlimited Match deck swiping
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Video & Voice Call capability
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> RSVP to private offline Salon Events
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Profile visibility logs & VIP badge
                  </li>
                </ul>
              </div>
              <Link
                href="/auth/signup"
                className="w-full text-center text-xs tracking-widest font-semibold text-white bg-[#1C1E21] hover:bg-[#C5A880] py-4 rounded-sm uppercase transition-all shadow-md"
              >
                Apply Luxe VIP
              </Link>
            </div>

            {/* Tier 3 */}
            <div className="bg-[#1C1E21] text-white rounded-sm p-8 flex flex-col justify-between shadow-sm">
              <div>
                <span className="text-[10px] tracking-widest text-[#C5A880] uppercase font-semibold">Bespoke Concierge</span>
                <h3 className="font-serif text-xl font-light text-[#FAFAF8] mt-2 mb-6">Aura Elite Reserve</h3>
                <p className="text-2xl font-light font-serif text-[#FAFAF8] mb-6">
                  {membershipToggle === "annual" ? "£399" : "£499"}<span className="text-xs font-sans text-white/50"> / month</span>
                </p>
                <div className="h-[1px] bg-white/10 mb-6" />
                <ul className="text-xs text-white/70 font-light flex flex-col gap-4 mb-8">
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880]" /> 1-on-1 private human Matchmaker
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880]" /> Double-blind bespoke outreach
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880]" /> Private travel arrangements
                  </li>
                  <li className="flex items-center gap-3">
                    <Heart className="w-3.5 h-3.5 text-[#C5A880]" /> Unlimited access to Reserve circles
                  </li>
                </ul>
              </div>
              <Link
                href="/auth/signup"
                className="w-full text-center text-xs tracking-widest font-semibold text-[#1C1E21] bg-white hover:bg-[#C5A880] hover:text-white py-4 rounded-sm uppercase transition-all"
              >
                Apply Reserve
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="bg-[#1C1E21] text-[#FAFAF8] py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo and Brand Statement */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <span className="font-serif text-2xl font-light tracking-[0.25em] text-white mb-4 block">AURA</span>
              <p className="text-xs text-white/50 font-light leading-relaxed max-w-sm mb-6">
                A private matching network designed for discerning individuals. Our platform values discretion, deep alignment, and offline romance.
              </p>
            </div>
            <span className="text-[10px] text-white/30 tracking-widest uppercase">
              &copy; 2026 Aura Luxe. All rights reserved.
            </span>
          </div>

          {/* Site links columns */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A880] font-semibold">Platform</span>
            <nav className="text-xs text-white/60 font-light flex flex-col gap-2.5">
              <Link href="/auth/login" className="hover:text-[#C5A880] transition-colors">Sign In</Link>
              <Link href="/auth/signup" className="hover:text-[#C5A880] transition-colors">Apply Directory</Link>
              <Link href="/dashboard" className="hover:text-[#C5A880] transition-colors">Aura Dashboard</Link>
              <Link href="/admin" className="hover:text-[#C5A880] transition-colors">Admin Console</Link>
            </nav>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A880] font-semibold">Philosophy</span>
            <nav className="text-xs text-white/60 font-light flex flex-col gap-2.5">
              <Link href="/about" className="hover:text-[#C5A880] transition-colors">Our Standard</Link>
              <Link href="/stories" className="hover:text-[#C5A880] transition-colors">Match Stories</Link>
              <Link href="/blog" className="hover:text-[#C5A880] transition-colors">The Journal</Link>
              <Link href="/maintenance" className="hover:text-[#C5A880] transition-colors">Network Status</Link>
            </nav>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A880] font-semibold">Support</span>
            <nav className="text-xs text-white/60 font-light flex flex-col gap-2.5">
              <Link href="/help" className="hover:text-[#C5A880] transition-colors">FAQ</Link>
              <Link href="/help/contact" className="hover:text-[#C5A880] transition-colors">Inquire/Support</Link>
              <Link href="/not-found" className="hover:text-[#C5A880] transition-colors">Report Portal</Link>
            </nav>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A880] font-semibold">Legals</span>
            <nav className="text-xs text-white/60 font-light flex flex-col gap-2.5">
              <Link href="/terms" className="hover:text-[#C5A880] transition-colors">Terms of Service</Link>
              <Link href="/privacy" className="hover:text-[#C5A880] transition-colors">Discretion & Privacy</Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
