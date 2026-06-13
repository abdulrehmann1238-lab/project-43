"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Heart, Check, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

export default function OnboardingPage() {
  const router = useRouter();
  const { currentUser, updateCurrentUser, logAction, triggerConfetti } = useDemo();
  const [step, setStep] = useState(0);

  // States for form inputs
  const [profession, setProfession] = useState(currentUser.profession);
  const [bio, setBio] = useState(currentUser.bio);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(currentUser.interests);
  const [selectedPhoto, setSelectedPhoto] = useState(currentUser.images[0]);
  const [verificationSubmitted, setVerificationSubmitted] = useState(false);

  const stepsList = [
    { name: "Orientation", desc: "Select avatar" },
    { name: "Sartorial", desc: "Define profession & bio" },
    { name: "Chemistry", desc: "Select interest tags" },
    { name: "Validation", desc: "Submit verification selfie" }
  ];

  // Preloaded luxury portrait selections
  const PRELOADED_AVATARS = [
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop"
  ];

  const INTERESTS_POOL = [
    "Minimalism", "Architecture", "Vinyl Records", "Modern Art", "Wine Tasting",
    "Sailing", "Classical Piano", "Gastronomy", "Skiing", "Hampstead Walks",
    "Opera", "Watchmaking", "Boutique Travel", "Philanthropy", "Contemporary Sculpture"
  ];

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(prev => prev.filter(i => i !== interest));
    } else {
      setSelectedInterests(prev => [...prev, interest]);
    }
  };

  const handleNext = () => {
    if (step < stepsList.length - 1) {
      setStep(prev => prev + 1);
    } else {
      // Save onboarding updates to state
      updateCurrentUser({
        profession,
        bio,
        interests: selectedInterests,
        images: [selectedPhoto, ...currentUser.images.slice(1)],
        verified: verificationSubmitted ? "pending" : "none"
      });
      
      logAction("Onboarding setup finalized. Redirecting to app dashboard.", "success");
      triggerConfetti();
      router.push("/dashboard");
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setStep(prev => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1E21] py-12 px-6 font-sans relative overflow-hidden flex flex-col justify-between">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(197,168,128,0.06)_0%,transparent_50%)] pointer-events-none" />

      {/* Top Header */}
      <div className="max-w-3xl mx-auto w-full flex items-center justify-between relative z-10 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full border border-[#C5A880] flex items-center justify-center bg-white">
            <div className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84]" />
          </div>
          <span className="font-serif text-sm tracking-[0.25em] text-[#1C1E21] uppercase">AURA</span>
        </div>
        <div className="text-xs text-[#617A92] uppercase tracking-widest font-medium">
          Step {step + 1} of {stepsList.length}
        </div>
      </div>

      {/* Main card box */}
      <div className="max-w-xl mx-auto w-full bg-white border border-[#DCE5EC] rounded-sm shadow-xl p-8 sm:p-12 relative z-10 my-auto">
        {/* Progress Dots Bar */}
        <div className="flex items-center justify-between mb-10">
          {stepsList.map((s, idx) => (
            <div key={idx} className="flex items-center flex-grow last:flex-grow-0">
              <div 
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-semibold border transition-all ${
                  idx <= step 
                    ? "bg-[#1C1E21] border-[#1C1E21] text-white" 
                    : "bg-[#FAFAF8] border-[#DCE5EC] text-[#617A92]"
                }`}
              >
                {idx < step ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </div>
              {idx < stepsList.length - 1 && (
                <div 
                  className={`h-[1px] flex-grow mx-2 transition-all ${
                    idx < step ? "bg-[#1C1E21]" : "bg-[#E9EEF2]"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Step contents */}
        <div className="min-h-[280px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
            >
              {step === 0 && (
                <div>
                  <h3 className="font-serif text-xl font-light mb-2">Select Your Aura Avatar</h3>
                  <p className="text-xs text-[#617A92] font-light mb-8 leading-relaxed">
                    Choose an elegant portrait representation. You can swap this photo or upload standard formats at any time later in settings.
                  </p>
                  
                  <div className="grid grid-cols-4 gap-3">
                    {PRELOADED_AVATARS.map((avatar, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setSelectedPhoto(avatar)}
                        className={`aspect-square rounded-sm overflow-hidden border-2 relative transition-all ${
                          selectedPhoto === avatar ? "border-[#C5A880]" : "border-transparent"
                        }`}
                      >
                        <img src={avatar} alt="Avatar option" className="w-full h-full object-cover" />
                        {selectedPhoto === avatar && (
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-white">
                            <Check className="w-5 h-5" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-[#FAFAF8] border border-dashed border-[#DCE5EC] rounded-sm text-center flex flex-col items-center">
                    <Camera className="w-6 h-6 text-[#617A92] mb-2" />
                    <span className="text-xs text-[#4D6474] font-medium">Or Upload Custom Photograph</span>
                    <span className="text-[10px] text-[#617A92] font-light mt-1">Accepts RAW, PNG, JPG under 10MB</span>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div>
                  <h3 className="font-serif text-xl font-light mb-2">Sartorial Presentation</h3>
                  <p className="text-xs text-[#617A92] font-light mb-6">
                    Aura members values precision. Select your vocation and describe your life philosophy in a brief aesthetic bio.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">
                        Vocation / Profession
                      </label>
                      <input
                        type="text"
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        placeholder="E.g. Lead Architect & Designer"
                        className="w-full px-4 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21]"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">
                        Biography / Life Philosophy
                      </label>
                      <textarea
                        rows={4}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder="Write something that inspires a meaningful alignment..."
                        className="w-full px-4 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21] resize-none leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <h3 className="font-serif text-xl font-light mb-2">Align Your Chemistry</h3>
                  <p className="text-xs text-[#617A92] font-light mb-6">
                    Toggle interest blocks. We use these tags along with value-alignment fields to calculate matching percentages.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {INTERESTS_POOL.map((interest) => {
                      const isSelected = selectedInterests.includes(interest);
                      return (
                        <button
                          type="button"
                          key={interest}
                          onClick={() => toggleInterest(interest)}
                          className={`text-xs px-3.5 py-2 rounded-full border transition-all ${
                            isSelected 
                              ? "bg-[#6B8A84] border-[#6B8A84] text-white" 
                              : "bg-[#FAFAF8] border-[#DCE5EC] text-[#617A92] hover:border-[#617A92]"
                          }`}
                        >
                          {interest}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center py-4">
                  <ShieldCheck className="w-12 h-12 text-[#C5A880] mx-auto mb-4" />
                  <h3 className="font-serif text-xl font-light mb-2">Secure Verification Request</h3>
                  <p className="text-xs text-[#617A92] font-light mb-6 leading-relaxed max-w-sm mx-auto">
                    Submit a verification photo. An administrator will verify your profile details and award the blue luxury security badge.
                  </p>

                  <div className="max-w-xs mx-auto border border-dashed border-[#DCE5EC] rounded-sm p-6 bg-[#FAFAF8] text-center mb-6">
                    {!verificationSubmitted ? (
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            setVerificationSubmitted(true);
                            logAction("Submitted custom profile verification selfie", "info");
                          }}
                          className="text-xs font-semibold text-[#FAFAF8] bg-[#1C1E21] hover:bg-[#C5A880] px-4 py-2.5 rounded-sm uppercase tracking-wider"
                        >
                          Upload Verification Selfie
                        </button>
                        <p className="text-[9px] text-[#617A92] font-light mt-2">Will appear in admin moderation queue immediately</p>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2 text-[#6B8A84]">
                        <Check className="w-5 h-5 fill-current" />
                        <span className="text-xs font-semibold uppercase tracking-wider">Selfie Uploaded Successfully</span>
                      </div>
                    )}
                  </div>

                  <p className="text-[10px] text-[#617A92] font-light italic">
                    Note: Verification requests can be approved/rejected on the Admin dashboard inside this demo.
                  </p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Action button bar */}
        <div className="flex items-center justify-between mt-10 pt-6 border-t border-[#E9EEF2]">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 0}
            className="text-xs font-semibold uppercase tracking-widest text-[#617A92] hover:text-[#1C1E21] disabled:opacity-30 disabled:pointer-events-none transition-colors"
          >
            Back
          </button>
          
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAFAF8] bg-[#1C1E21] hover:bg-[#C5A880] px-6 py-4.5 rounded-sm transition-all shadow-md"
          >
            {step === stepsList.length - 1 ? "Complete & Enter" : "Continue"}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="text-center relative z-10 text-[9px] text-[#617A92] uppercase tracking-[0.3em] mt-8">
        Secure Handshake &bull; Discretion Code
      </div>
    </div>
  );
}
