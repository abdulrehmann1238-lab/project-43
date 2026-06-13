"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Compass, MessageSquare, Heart, Sparkles, User, Settings, 
  Bell, Check, X, ShieldAlert, Star, Send, Phone, Video, 
  Search, Sliders, Play, Pause, Paperclip, Smile, MoreVertical, 
  Unlock, CreditCard, LogOut, CheckCircle, Trash2, EyeOff, Volume2, ShieldCheck, Flag, Lock
} from "lucide-react";
import { useDemo, Profile, ChatThread, Message } from "@/context/DemoContext";

export default function DashboardController() {
  const pathname = usePathname();
  const router = useRouter();
  
  // Extract sub-route path
  // E.g., /dashboard/discover -> discover, /dashboard/settings/privacy -> settings/privacy
  const subRoute = pathname.replace("/dashboard", "").replace(/^\//, "");
  
  const { 
    currentUser, updateCurrentUser, discoverDeck, likeProfile, passProfile, 
    toggleFavorite, chats, sendMessage, addReaction, togglePinChat, toggleArchiveChat,
    activeChatId, setActiveChatId, notifications, markNotificationsAsRead, 
    visitors, likesYou, favoritesList, stories, events, toggleRsvp, 
    blockedUsers, blockUser, reportUser, muteUser, triggerConfetti, logAction, resetDemo
  } = useDemo();

  // Local dashboard settings
  const [activeTab, setActiveTab] = useState(subRoute || "home");
  const [showNotifications, setShowNotifications] = useState(false);
  const [videoCallActive, setVideoCallActive] = useState(false);
  const [videoCallUser, setVideoCallUser] = useState<Profile | null>(null);
  
  const [profession, setProfession] = useState(currentUser.profession);
  const [bio, setBio] = useState(currentUser.bio);

  useEffect(() => {
    setProfession(currentUser.profession);
    setBio(currentUser.bio);
  }, [currentUser.profession, currentUser.bio]);
  
  // Synchronize path and tab
  useEffect(() => {
    setActiveTab(subRoute || "home");
  }, [subRoute]);

  const navigateTo = (tabName: string) => {
    setActiveTab(tabName);
    if (tabName === "home") {
      router.push("/dashboard");
    } else {
      router.push(`/dashboard/${tabName}`);
    }
  };

  // 1. DISCOVER STATE
  const [discoverIndex, setDiscoverIndex] = useState(0);
  const [activeFilterGender, setActiveFilterGender] = useState("all");
  const [activeFilterCompatibility, setActiveFilterCompatibility] = useState(80);
  const currentDiscoverProfile = discoverDeck
    .filter(p => !blockedUsers.includes(p.id))
    .filter(p => activeFilterGender === "all" || p.gender === activeFilterGender)
    .filter(p => p.compatibility >= activeFilterCompatibility)[discoverIndex];

  // 2. MESSAGING STATE
  const activeChat = chats.find(c => c.id === activeChatId);
  const [chatInput, setChatInput] = useState("");
  const [chatSearch, setChatSearch] = useState("");
  const [chatFilter, setChatFilter] = useState<"active" | "archived">("active");
  const [showEmojiPicker, setShowEmojiPicker] = useState<string | null>(null);
  const [playingVoiceNote, setPlayingVoiceNote] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll chats
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat?.messages, activeChat?.isTyping]);

  // 3. SEARCH & ADVANCED MATCHMAKING STATE
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFilters, setSearchFilters] = useState({
    minAge: 25,
    maxAge: 40,
    location: "London",
    interest: "all"
  });

  // 4. CHECKOUT STATE
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  // 5. STORIES STATE
  const [activeStoryIdx, setActiveStoryIdx] = useState<number | null>(null);
  
  // 6. VIDEO CALL SIMULATION EFFECT
  const [videoCallTimer, setVideoCallTimer] = useState(0);
  const [videoCallMuted, setVideoCallMuted] = useState(false);
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (videoCallActive) {
      timer = setInterval(() => {
        setVideoCallTimer(prev => prev + 1);
      }, 1000);
    } else {
      setVideoCallTimer(0);
    }
    return () => clearInterval(timer);
  }, [videoCallActive]);

  // Format call timer
  const formatCallTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${rem.toString().padStart(2, "0")}`;
  };

  // Start video call mockup
  const startVideoCall = (profile: Profile) => {
    setVideoCallUser(profile);
    setVideoCallActive(true);
    logAction(`Started simulated video call session with ${profile.name}`, "info");
  };

  // Complete VIP checkout mock
  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutLoading(true);
    setTimeout(() => {
      setCheckoutLoading(false);
      setCheckoutSuccess(true);
      updateCurrentUser({ membership: "vip" });
      triggerConfetti();
      logAction("SUBSCRIPTION UPGRADED: Account upgraded to VIP membership status.", "success");
    }, 1500);
  };

  // System actions (toggled from settings)
  const [accountStatus, setAccountStatus] = useState<"active" | "disabled" | "deleted">("active");
  const handleDisableAccount = () => {
    setAccountStatus("disabled");
    logAction("SECURITY: Account disabled by user", "warning");
  };
  const handleRestoreAccount = () => {
    setAccountStatus("active");
    logAction("SECURITY: Account restored by user", "success");
  };
  const handleDeleteAccount = () => {
    setAccountStatus("deleted");
    logAction("SECURITY: Account deletion requested by user", "error");
    setTimeout(() => {
      router.push("/");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1E21] font-sans flex flex-col md:flex-row relative">
      
      {/* 1. SIDEBAR (Premium Luxury Shell Desktop) */}
      <aside className="w-64 bg-white border-r border-[#E9EEF2] hidden md:flex flex-col justify-between p-6 h-screen sticky top-0">
        <div>
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8 group">
            <div className="w-8 h-8 rounded-full border border-[#C5A880] flex items-center justify-center bg-white shadow-sm">
              <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-[#C5A880] to-[#6B8A84] opacity-85" />
            </div>
            <span className="font-serif text-lg tracking-[0.25em] uppercase text-[#1C1E21]">AURA</span>
          </Link>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            <button
              onClick={() => navigateTo("home")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "home" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Sparkles className="w-4 h-4 text-[#C5A880]" />
              Aura Board
            </button>

            <button
              onClick={() => navigateTo("discover")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "discover" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Compass className="w-4 h-4 text-[#6B8A84]" />
              Discover
            </button>

            <button
              onClick={() => navigateTo("search")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "search" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Search className="w-4 h-4" />
              Deep Search
            </button>

            <button
              onClick={() => navigateTo("matches")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "matches" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Heart className="w-4 h-4 text-rose-300" />
              Alignments
            </button>

            <button
              onClick={() => navigateTo("messages")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "messages" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-[#617A92]" />
                Conversations
              </div>
              {chats.some(c => c.messages.some(m => m.sender === "them" && m.status === "delivered")) && (
                <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
              )}
            </button>

            <button
              onClick={() => navigateTo("likes")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "likes" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Star className="w-4 h-4 text-[#C5A880]" />
              Liked You
            </button>

            <button
              onClick={() => navigateTo("profile")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "profile" || activeTab === "profile/edit" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <User className="w-4 h-4" />
              Aura Profile
            </button>

            <button
              onClick={() => navigateTo("membership")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "membership" || activeTab === "checkout" ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <CreditCard className="w-4 h-4 text-[#6B8A84]" />
              Membership
            </button>

            <button
              onClick={() => navigateTo("settings/account")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab.includes("settings") ? "bg-[#F5F5F3] text-[#1C1E21]" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Settings className="w-4 h-4" />
              Settings
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="space-y-4 pt-6 border-t border-[#E9EEF2]">
          <Link 
            href="/admin" 
            className="flex items-center gap-3 px-4 py-2 bg-[#FAFAF8] border border-[#DCE5EC] hover:border-[#6B8A84] rounded-sm text-[10px] tracking-wider font-semibold uppercase text-[#617A92] hover:text-[#1C1E21] transition-all"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-[#6B8A84]" />
            Admin Console
          </Link>
          <div className="flex items-center gap-3 px-2">
            <div className="relative">
              <img src={currentUser.images[0]} alt="Avatar" className="w-8 h-8 rounded-full object-cover" />
              {currentUser.verified === "verified" && (
                <span className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-[#E9EEF2]">
                  <Star className="w-2.5 h-2.5 text-[#C5A880] fill-current" />
                </span>
              )}
            </div>
            <div>
              <p className="text-[10px] font-semibold tracking-wider text-[#1C1E21]">{currentUser.name}</p>
              <span className="text-[8px] tracking-widest uppercase font-semibold text-[#6B8A84]">{currentUser.membership === "vip" ? "VIP Luxe" : "Essential"}</span>
            </div>
          </div>
          <button 
            onClick={() => {
              logAction("Session terminated by user logout", "warning");
              router.push("/");
            }}
            className="w-full flex items-center gap-3 px-4 py-2 hover:bg-[#FAFAF8] rounded-sm text-[10px] font-semibold tracking-widest uppercase text-red-400 transition-colors text-left"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* 2. TOP BAR & NOTIFICATIONS DRAWERS */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-[#E9EEF2] flex items-center justify-between px-6 z-40 relative">
          <div className="flex items-center gap-4">
            <h2 className="text-sm tracking-[0.25em] font-semibold text-[#1C1E21] uppercase font-serif md:hidden">AURA</h2>
            <div className="hidden md:flex items-center gap-2 text-xs text-[#617A92] font-medium">
              <span>Circle Node London</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
          </div>

          <div className="flex items-center gap-4 relative">
            {/* Quick Demo Reset Trigger */}
            <button
              onClick={resetDemo}
              className="text-[9px] tracking-widest font-semibold uppercase px-3 py-1.5 bg-[#FAFAF8] hover:bg-[#E9EEF2] border border-[#DCE5EC] rounded-sm text-[#617A92] hover:text-[#1C1E21] transition-colors"
            >
              Reset Demo
            </button>

            {/* Notification Drawer Toggle */}
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                markNotificationsAsRead();
              }}
              className="p-2.5 hover:bg-[#FAFAF8] rounded-full relative text-[#617A92] hover:text-[#1C1E21] transition-colors cursor-pointer"
            >
              <Bell className="w-4.5 h-4.5" />
              {notifications.some(n => !n.read) && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#C5A880] border border-white" />
              )}
            </button>

            {/* Notifications overlay popover */}
            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 top-14 w-80 bg-white border border-[#DCE5EC] rounded-sm p-4 shadow-xl max-h-[350px] overflow-y-auto"
                >
                  <div className="flex items-center justify-between border-b border-[#E9EEF2] pb-3 mb-3">
                    <span className="text-[10px] tracking-widest font-semibold uppercase text-[#1C1E21]">Aura Alert Center</span>
                    <button 
                      onClick={() => setShowNotifications(false)}
                      className="text-[10px] tracking-widest font-semibold text-[#617A92] uppercase"
                    >
                      Close
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <div className="text-center py-8 text-xs text-[#617A92] font-light">
                      No notifications logged at this node.
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {notifications.map((n) => (
                        <div 
                          key={n.id} 
                          onClick={() => {
                            if (n.sender) {
                              setActiveChatId(`c-${n.sender.id}`);
                              navigateTo("messages");
                            }
                            setShowNotifications(false);
                          }}
                          className="p-2.5 hover:bg-[#FAFAF8] rounded-sm transition-colors border-l-2 border-[#C5A880] text-left cursor-pointer"
                        >
                          <p className="text-xs font-semibold text-[#1C1E21]">{n.title}</p>
                          <p className="text-[10px] text-[#617A92] font-light mt-0.5 leading-normal">{n.description}</p>
                          <span className="text-[8px] text-[#617A92]/60 uppercase tracking-widest block mt-1.5">{n.timestamp}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* 3. DYNAMIC VIEWS SWITCHER CONTAINER */}
        <main className="flex-grow p-6 sm:p-8 md:p-12 max-w-7xl mx-auto w-full relative z-10">
          
          {accountStatus === "disabled" && (
            <div className="bg-white border-2 border-[#C5A880] rounded-sm p-8 text-center max-w-md mx-auto my-12 shadow-xl">
              <ShieldAlert className="w-12 h-12 text-[#C5A880] mx-auto mb-4" />
              <h3 className="font-serif text-xl font-light mb-2">Aura Vault Disabled</h3>
              <p className="text-xs text-[#617A92] font-light leading-relaxed mb-6">
                Your profile is completely hidden from the matching decks. Re-enable to resume your alignments.
              </p>
              <button
                onClick={handleRestoreAccount}
                className="text-xs tracking-widest font-semibold text-[#FAFAF8] bg-[#1C1E21] hover:bg-[#6B8A84] px-6 py-3.5 rounded-sm uppercase transition-colors"
              >
                Restore Profile Vault
              </button>
            </div>
          )}

          {accountStatus === "deleted" && (
            <div className="bg-white border-2 border-red-400 rounded-sm p-8 text-center max-w-md mx-auto my-12 shadow-xl">
              <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-light mb-2">Deauthorizing Account...</h3>
              <p className="text-xs text-[#617A92] font-light leading-relaxed mb-4">
                Deleting all matching caches, verification states, and message backups. Returning to homepage.
              </p>
            </div>
          )}

          {accountStatus === "active" && (
            <>
              {/* TAB 1: MAIN DASHBOARD SUMMARY */}
              {activeTab === "home" && (
                <div className="space-y-10">
                  {/* Executive greeting header */}
                  <div className="flex flex-col md:flex-row md:items-end justify-between">
                    <div>
                      <span className="text-[10px] tracking-[0.25em] font-semibold text-[#C5A880] uppercase mb-1 block">Aura Executive</span>
                      <h1 className="text-3xl font-light font-serif text-[#1C1E21]">
                        Welcome Back, {currentUser.name.split(" ")[0]}
                      </h1>
                    </div>
                    <p className="text-xs text-[#617A92] font-light uppercase tracking-widest mt-2 md:mt-0">
                      VIP Status Code Active
                    </p>
                  </div>

                  {/* Summary cards grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm">
                      <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Aura Score</span>
                      <p className="text-3xl font-serif font-light text-[#C5A880]">{currentUser.profileCompletion}%</p>
                      <div className="h-1 bg-[#E9EEF2] rounded-full mt-3 overflow-hidden">
                        <div className="h-full bg-[#C5A880]" style={{ width: `${currentUser.profileCompletion}%` }} />
                      </div>
                      <span className="text-[8px] text-[#617A92]/70 uppercase font-medium tracking-wide mt-2 block">
                        Completion Level
                      </span>
                    </div>

                    <div 
                      onClick={() => navigateTo("likes")}
                      className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm cursor-pointer hover:border-[#6B8A84] transition-all"
                    >
                      <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Aura Alliances</span>
                      <p className="text-3xl font-serif font-light text-[#6B8A84]">{likesYou.length}</p>
                      <p className="text-[8px] text-[#617A92]/70 uppercase font-medium tracking-wide mt-4">
                        Refined Members Liked You
                      </p>
                    </div>

                    <div 
                      onClick={() => navigateTo("likes")}
                      className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm cursor-pointer hover:border-[#6B8A84] transition-all"
                    >
                      <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Visitors List</span>
                      <p className="text-3xl font-serif font-light text-[#617A92]">{visitors.length}</p>
                      <p className="text-[8px] text-[#617A92]/70 uppercase font-medium tracking-wide mt-4">
                        Discerning profile visits
                      </p>
                    </div>

                    <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm">
                      <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Verification</span>
                      <div className="flex items-center gap-2 mt-2">
                        {currentUser.verified === "verified" ? (
                          <>
                            <ShieldCheck className="w-5 h-5 text-[#6B8A84]" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#6B8A84]">VERIFIED MEMBER</span>
                          </>
                        ) : currentUser.verified === "pending" ? (
                          <>
                            <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-amber-500">AUDIT PENDING</span>
                          </>
                        ) : (
                          <>
                            <X className="w-5 h-5 text-red-400" />
                            <span className="text-xs font-semibold uppercase tracking-wider text-[#617A92]">UNVERIFIED</span>
                          </>
                        )}
                      </div>
                      <p className="text-[8px] text-[#617A92]/70 uppercase font-medium tracking-wide mt-4">
                        Identity Authentication Status
                      </p>
                    </div>
                  </div>

                  {/* Split body: Left matches suggestions, right feed/stories */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Suggestions list */}
                    <div className="lg:col-span-8 bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-serif text-lg font-light text-[#1C1E21]">High Compatibility Matches</h3>
                        <button 
                          onClick={() => navigateTo("matches")}
                          className="text-[9px] tracking-widest font-semibold uppercase text-[#C5A880] hover:text-[#1C1E21]"
                        >
                          View All
                        </button>
                      </div>

                      <div className="space-y-4">
                        {discoverDeck.slice(0, 3).map((profile) => (
                          <div 
                            key={profile.id}
                            className="flex items-center justify-between p-4 bg-[#F8F7F4] border border-[#E9EEF2] rounded-sm"
                          >
                            <div className="flex items-center gap-4">
                              <img src={profile.images[0]} alt={profile.name} className="w-12 h-12 rounded-full object-cover" />
                              <div>
                                <h4 className="text-xs font-bold text-[#1C1E21] flex items-center gap-1.5">
                                  {profile.name}, {profile.age}
                                  {profile.verified && <Star className="w-3.5 h-3.5 text-[#C5A880] fill-current" />}
                                </h4>
                                <p className="text-[10px] text-[#617A92] font-light mt-0.5">{profile.profession} &bull; {profile.location}</p>
                              </div>
                            </div>
                            <div className="text-right flex items-center gap-4">
                              <div className="hidden sm:block">
                                <span className="text-[8px] tracking-widest text-[#617A92] uppercase font-semibold block">Alignment</span>
                                <span className="text-xs font-serif font-light text-[#C5A880]">{profile.compatibility}%</span>
                              </div>
                              <button
                                onClick={() => {
                                  setActiveChatId(`c-${profile.id}`);
                                  navigateTo("messages");
                                }}
                                className="px-3 py-1.5 bg-[#1C1E21] hover:bg-[#C5A880] text-white text-[9px] font-semibold uppercase tracking-wider rounded-sm"
                              >
                                Connect
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Stories Carousel panel right */}
                    <div className="lg:col-span-4 bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-6">Member Stories</h3>
                        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
                          {stories.map((story, i) => (
                            <button
                              key={story.id}
                              onClick={() => setActiveStoryIdx(i)}
                              className="flex flex-col items-center gap-1.5 flex-shrink-0 cursor-pointer"
                            >
                              <div className="w-14 h-14 rounded-full p-0.5 border-2 border-[#C5A880] overflow-hidden">
                                <img src={story.user.images[0]} alt={story.user.name} className="w-full h-full object-cover rounded-full" />
                              </div>
                              <span className="text-[9px] tracking-wide text-[#617A92] font-medium">{story.user.name.split(" ")[0]}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Event Board Mini */}
                      <div className="border-t border-[#E9EEF2] pt-6 mt-6">
                        <h4 className="text-[10px] tracking-widest text-[#617A92] uppercase font-semibold mb-3">Salon Invitation</h4>
                        <div className="p-4 bg-[#FAFAF8] border border-[#E9EEF2] rounded-sm">
                          <p className="text-[10px] text-[#6B8A84] font-semibold tracking-wide">{events[0]?.date}</p>
                          <h5 className="text-xs font-bold text-[#1C1E21] mt-1">{events[0]?.title}</h5>
                          <button
                            onClick={() => navigateTo("discover")}
                            className="text-[8px] tracking-widest text-[#C5A880] hover:text-[#1C1E21] uppercase font-bold mt-3 block"
                          >
                            Explore Invitation &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: DISCOVER DECK */}
              {activeTab === "discover" && (
                <div className="max-w-2xl mx-auto space-y-8">
                  {/* Card Swiper Deck Header Filter */}
                  <div className="flex items-center justify-between border-b border-[#E9EEF2] pb-4">
                    <div>
                      <h2 className="font-serif text-xl font-light text-[#1C1E21]">Aura Discover Deck</h2>
                      <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Discreet matching engine active</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <select 
                        value={activeFilterGender}
                        onChange={(e) => {
                          setActiveFilterGender(e.target.value);
                          setDiscoverIndex(0);
                        }}
                        className="text-[10px] bg-white border border-[#DCE5EC] rounded-sm p-2 outline-none font-semibold text-[#617A92] uppercase cursor-pointer"
                      >
                        <option value="all">All genders</option>
                        <option value="female">Women</option>
                        <option value="male">Men</option>
                      </select>
                    </div>
                  </div>

                  {/* Swiper Card frame */}
                  {currentDiscoverProfile ? (
                    <div className="space-y-6">
                      <div className="bg-white border border-[#E9EEF2] rounded-sm overflow-hidden shadow-xl relative aspect-[4/5] sm:aspect-[4/4.5] flex flex-col justify-end group">
                        
                        {/* Static images slideshow */}
                        <div className="absolute inset-0 bg-slate-900">
                          <img 
                            src={currentDiscoverProfile.images[0]} 
                            alt={currentDiscoverProfile.name} 
                            className="w-full h-full object-cover grayscale-[15%] opacity-90"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                        </div>

                        {/* Top alignment float badge */}
                        <div className="absolute top-6 left-6 z-20 bg-white/20 backdrop-blur-md px-3.5 py-2 rounded-full border border-white/25 text-white text-xs flex items-center gap-2">
                          <Star className="w-3.5 h-3.5 text-[#C5A880] fill-current" />
                          <span>{currentDiscoverProfile.compatibility}% Compatibility Score</span>
                        </div>

                        {/* Bottom Profile Details Overlay */}
                        <div className="p-8 relative z-20 text-white text-left">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-2xl font-light font-serif flex items-center gap-2">
                              {currentDiscoverProfile.name}, {currentDiscoverProfile.age}
                              {currentDiscoverProfile.verified && (
                                <Star className="w-4 h-4 text-[#C5A880] fill-current" />
                              )}
                            </h3>
                            <span className="text-[10px] tracking-widest uppercase font-semibold text-[#6B8A84]">{currentDiscoverProfile.profession}</span>
                          </div>
                          
                          <p className="text-xs text-white/75 font-light leading-relaxed mb-6 max-w-xl">
                            {currentDiscoverProfile.bio}
                          </p>

                          {/* Profile details grid */}
                          <div className="grid grid-cols-2 gap-y-3 gap-x-6 border-t border-white/10 pt-6 mb-6">
                            <div>
                              <span className="text-[8px] text-white/50 tracking-wider uppercase block">Education</span>
                              <span className="text-xs font-light">{currentDiscoverProfile.education}</span>
                            </div>
                            <div>
                              <span className="text-[8px] text-white/50 tracking-wider uppercase block">Relationship Focus</span>
                              <span className="text-xs font-light">{currentDiscoverProfile.relationshipGoals}</span>
                            </div>
                          </div>

                          {/* Interest tags */}
                          <div className="flex flex-wrap gap-1.5">
                            {currentDiscoverProfile.interests.slice(0, 3).map((tag, i) => (
                              <span key={i} className="text-[9px] px-2.5 py-1 bg-white/10 rounded-full border border-white/15">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Interactive floating options (Block/Report user) */}
                        <div className="absolute top-6 right-6 z-20 flex gap-2">
                          <button
                            onClick={() => blockUser(currentDiscoverProfile.id)}
                            title="Block User"
                            className="p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-red-400 hover:bg-black/60 transition-colors"
                          >
                            <EyeOff className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => reportUser(currentDiscoverProfile.id, "Disrespectful Profile")}
                            title="Report User"
                            className="p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 text-[#C5A880] hover:bg-black/60 transition-colors"
                          >
                            <Flag className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Swiper Action Tinder-style Buttons */}
                      <div className="flex items-center justify-center gap-6">
                        <button
                          onClick={() => passProfile(currentDiscoverProfile.id)}
                          className="w-14 h-14 rounded-full border border-[#DCE5EC] bg-white text-[#617A92] hover:border-red-400 hover:text-red-500 shadow-md flex items-center justify-center transition-all hover:scale-105"
                        >
                          <X className="w-6 h-6" />
                        </button>
                        
                        <button
                          onClick={() => toggleFavorite(currentDiscoverProfile.id)}
                          className="w-11 h-11 rounded-full border border-[#DCE5EC] bg-white text-[#C5A880] hover:border-[#C5A880] hover:bg-[#F8F7F4] shadow-sm flex items-center justify-center transition-all hover:scale-105"
                        >
                          <Star className="w-4.5 h-4.5" />
                        </button>

                        <button
                          onClick={() => likeProfile(currentDiscoverProfile.id)}
                          className="w-14 h-14 rounded-full border border-[#DCE5EC] bg-white text-[#6B8A84] hover:border-[#6B8A84] hover:text-[#6B8A84] shadow-md flex items-center justify-center transition-all hover:scale-105"
                        >
                          <Heart className="w-6 h-6 fill-current" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-20 bg-white border border-[#E9EEF2] rounded-sm p-8 shadow-sm">
                      <Compass className="w-12 h-12 text-[#C5A880] mx-auto mb-4" />
                      <h3 className="font-serif text-lg font-light mb-2">Aura Cycle Complete</h3>
                      <p className="text-xs text-[#617A92] font-light leading-relaxed mb-6 max-w-sm mx-auto">
                        You've evaluated all members matching your criteria. Check back tomorrow for curated alignments.
                      </p>
                      <button
                        onClick={() => {
                          setDiscoverIndex(0);
                          setActiveFilterGender("all");
                        }}
                        className="text-xs tracking-widest font-semibold text-[#FAFAF8] bg-[#1C1E21] hover:bg-[#C5A880] px-6 py-3 rounded-sm uppercase transition-colors"
                      >
                        Reset Discover deck filters
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: DEEP SEARCH & COMPATIBILITY FILTER */}
              {activeTab === "search" && (
                <div className="space-y-8">
                  <div className="border-b border-[#E9EEF2] pb-4">
                    <h2 className="font-serif text-xl font-light text-[#1C1E21]">Advanced Alignment Search</h2>
                    <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Cross-examine parameters in the network</p>
                  </div>

                  {/* Filter panel */}
                  <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-6">
                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">Target Location</label>
                      <input
                        type="text"
                        value={searchFilters.location}
                        onChange={(e) => setSearchFilters(prev => ({ ...prev, location: e.target.value }))}
                        className="w-full px-3 py-2 text-xs bg-[#F8F7F4] border border-[#DCE5EC] rounded-sm outline-none text-[#1C1E21]"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">Min Match Compatibility</label>
                      <input
                        type="number"
                        min="70"
                        max="98"
                        value={activeFilterCompatibility}
                        onChange={(e) => setActiveFilterCompatibility(parseInt(e.target.value) || 80)}
                        className="w-full px-3 py-2 text-xs bg-[#F8F7F4] border border-[#DCE5EC] rounded-sm outline-none text-[#1C1E21]"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-2">Age Bracket</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          value={searchFilters.minAge}
                          onChange={(e) => setSearchFilters(prev => ({ ...prev, minAge: parseInt(e.target.value) || 20 }))}
                          className="w-full px-2 py-2 text-xs bg-[#F8F7F4] border border-[#DCE5EC] rounded-sm text-center outline-none text-[#1C1E21]"
                        />
                        <span className="text-xs text-[#617A92]">-</span>
                        <input
                          type="number"
                          value={searchFilters.maxAge}
                          onChange={(e) => setSearchFilters(prev => ({ ...prev, maxAge: parseInt(e.target.value) || 50 }))}
                          className="w-full px-2 py-2 text-xs bg-[#F8F7F4] border border-[#DCE5EC] rounded-sm text-center outline-none text-[#1C1E21]"
                        />
                      </div>
                    </div>
                    <div className="flex items-end">
                      <button
                        onClick={() => {
                          logAction(`Search query executed: Location ${searchFilters.location}, Min Compatibility ${activeFilterCompatibility}%`, "info");
                          triggerConfetti();
                        }}
                        className="w-full py-2.5 bg-[#1C1E21] hover:bg-[#6B8A84] text-white text-[10px] font-semibold uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
                      >
                        Execute Deep Filter
                      </button>
                    </div>
                  </div>

                  {/* Results list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                    {discoverDeck
                      .filter(p => !blockedUsers.includes(p.id))
                      .filter(p => p.compatibility >= activeFilterCompatibility)
                      .filter(p => p.age >= searchFilters.minAge && p.age <= searchFilters.maxAge)
                      .map((profile) => (
                        <div 
                          key={profile.id}
                          className="bg-white border border-[#E9EEF2] rounded-sm overflow-hidden flex flex-col sm:flex-row shadow-sm hover:shadow-lg transition-all"
                        >
                          <div className="w-full sm:w-2/5 aspect-[4/3] sm:aspect-auto bg-slate-900 relative">
                            <img src={profile.images[0]} alt={profile.name} className="w-full h-full object-cover grayscale-[10%]" />
                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-full border border-[#DCE5EC] text-[9px] font-bold text-[#1C1E21]">
                              {profile.compatibility}% Align
                            </div>
                          </div>
                          <div className="w-full sm:w-3/5 p-6 flex flex-col justify-between text-left">
                            <div>
                              <h4 className="font-serif text-lg font-light text-[#1C1E21] flex items-center gap-1.5">
                                {profile.name}
                                {profile.verified && <Star className="w-3.5 h-3.5 text-[#C5A880] fill-current" />}
                              </h4>
                              <span className="text-[8px] tracking-widest uppercase font-semibold text-[#6B8A84] block mt-0.5 mb-3">{profile.profession}</span>
                              <p className="text-[11px] text-[#617A92] leading-normal font-light mb-4">{profile.bio.substring(0, 100)}...</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => {
                                  setActiveChatId(`c-${profile.id}`);
                                  navigateTo("messages");
                                }}
                                className="flex-grow py-2 bg-[#1C1E21] hover:bg-[#C5A880] text-white text-[9px] font-semibold uppercase tracking-wider rounded-sm text-center transition-colors"
                              >
                                Send Request
                              </button>
                              <button
                                onClick={() => toggleFavorite(profile.id)}
                                className="px-3 py-2 border border-[#DCE5EC] hover:bg-[#F5F5F3] rounded-sm text-[#C5A880]"
                              >
                                <Star className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: ALIGNMENTS / COMPATIBILITY MAP */}
              {activeTab === "matches" && (
                <div className="space-y-8">
                  <div className="border-b border-[#E9EEF2] pb-4 text-left">
                    <h2 className="font-serif text-xl font-light text-[#1C1E21]">High Compatibility Suggestions</h2>
                    <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Algorithmic alignment factors</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {discoverDeck.slice(0, 4).map((profile) => (
                      <div 
                        key={profile.id}
                        className="bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-6"
                      >
                        {/* Header card info */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <img src={profile.images[0]} alt={profile.name} className="w-14 h-14 rounded-full object-cover" />
                            <div className="text-left">
                              <h4 className="font-serif text-lg font-light text-[#1C1E21] flex items-center gap-1.5">
                                {profile.name}
                                {profile.verified && <Star className="w-3.5 h-3.5 text-[#C5A880] fill-current" />}
                              </h4>
                              <p className="text-[9px] text-[#617A92] uppercase tracking-widest">{profile.profession} &bull; {profile.location}</p>
                            </div>
                          </div>

                          <div className="text-right">
                            <span className="text-[8px] tracking-widest uppercase text-[#617A92] block">Compatibility</span>
                            <span className="text-xl font-serif font-light text-[#C5A880]">{profile.compatibility}%</span>
                          </div>
                        </div>

                        {/* Alignment checklist */}
                        <div className="grid grid-cols-2 gap-4 border-t border-b border-[#E9EEF2] py-4 text-left">
                          <div>
                            <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Shared Interest Alignment</span>
                            <p className="text-xs font-semibold text-[#1C1E21] mt-0.5">Architecture, Wine Tasting</p>
                          </div>
                          <div>
                            <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Lifestyle Alignment</span>
                            <p className="text-xs font-semibold text-[#1C1E21] mt-0.5">Early Riser, High Activity</p>
                          </div>
                          <div>
                            <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Values Alignment</span>
                            <p className="text-xs font-semibold text-[#1C1E21] mt-0.5">Creative Harmony, Trust</p>
                          </div>
                          <div>
                            <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Personality Alignment</span>
                            <p className="text-xs font-semibold text-[#1C1E21] mt-0.5">Calm / Reflective Mix</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                              setActiveChatId(`c-${profile.id}`);
                              navigateTo("messages");
                            }}
                            className="flex-grow py-3 bg-[#1C1E21] hover:bg-[#6B8A84] text-white text-[10px] font-semibold uppercase tracking-widest rounded-sm text-center transition-colors shadow-sm"
                          >
                            Initiate Direct Dialogue
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: MESSAGING CENTER (World-Class Messaging Experience) */}
              {activeTab === "messages" && (
                <div className="bg-white border border-[#E9EEF2] rounded-sm shadow-xl h-[80vh] overflow-hidden flex">
                  
                  {/* Sidebar contacts list */}
                  <div className="w-80 border-r border-[#E9EEF2] flex flex-col h-full bg-[#FAFAF8]">
                    {/* Search inside messages */}
                    <div className="p-4 border-b border-[#E9EEF2] bg-white">
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#617A92]">
                          <Search className="w-3.5 h-3.5" />
                        </span>
                        <input
                          type="text"
                          placeholder="Search chat database..."
                          value={chatSearch}
                          onChange={(e) => setChatSearch(e.target.value)}
                          className="w-full pl-9 pr-3 py-2 text-xs bg-[#F5F5F3] border border-[#DCE5EC] rounded-sm outline-none text-[#1C1E21]"
                        />
                      </div>

                      {/* Archived vs Active toggle */}
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => setChatFilter("active")}
                          className={`text-[9px] tracking-widest font-semibold uppercase px-3 py-1 rounded-sm border ${
                            chatFilter === "active" ? "bg-[#1C1E21] border-[#1C1E21] text-white" : "bg-white text-[#617A92]"
                          }`}
                        >
                          Conversations
                        </button>
                        <button
                          onClick={() => setChatFilter("archived")}
                          className={`text-[9px] tracking-widest font-semibold uppercase px-3 py-1 rounded-sm border ${
                            chatFilter === "archived" ? "bg-[#1C1E21] border-[#1C1E21] text-white" : "bg-white text-[#617A92]"
                          }`}
                        >
                          Archived
                        </button>
                      </div>
                    </div>

                    {/* Chat list */}
                    <div className="flex-grow overflow-y-auto space-y-1 p-2">
                      {chats
                        .filter(c => chatFilter === "active" ? !c.isArchived : c.isArchived)
                        .filter(c => c.user.name.toLowerCase().includes(chatSearch.toLowerCase()))
                        .map((thread) => {
                          const lastMsg = thread.messages[thread.messages.length - 1];
                          const isUnread = lastMsg && lastMsg.sender === "them" && lastMsg.status !== "read";
                          return (
                            <div
                              key={thread.id}
                              onClick={() => {
                                setActiveChatId(thread.id);
                                // Mark messages in thread as read on select
                                chats.forEach(c => {
                                  if (c.id === thread.id) {
                                    c.messages.forEach(m => m.status = "read");
                                  }
                                });
                              }}
                              className={`p-3.5 rounded-sm flex items-center justify-between hover:bg-white border transition-all cursor-pointer ${
                                activeChatId === thread.id 
                                  ? "bg-white border-[#C5A880] shadow-sm" 
                                  : "border-transparent"
                              }`}
                            >
                              <div className="flex items-center gap-3 text-left">
                                <div className="relative">
                                  <img src={thread.user.images[0]} alt={thread.user.name} className="w-10 h-10 rounded-full object-cover" />
                                  {thread.user.verified && (
                                    <span className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5 border border-[#E9EEF2]">
                                      <Star className="w-2.5 h-2.5 text-[#C5A880] fill-current" />
                                    </span>
                                  )}
                                </div>
                                <div className="max-w-[150px]">
                                  <h4 className="text-xs font-bold text-[#1C1E21] flex items-center gap-1">
                                    {thread.user.name.split(" ")[0]}
                                    {thread.isPinned && <span className="text-[8px] text-[#C5A880] font-semibold">PIN</span>}
                                  </h4>
                                  <p className="text-[10px] text-[#617A92] truncate mt-0.5 leading-snug">
                                    {thread.isTyping ? (
                                      <span className="text-[#6B8A84] font-medium animate-pulse">Typing...</span>
                                    ) : lastMsg ? (
                                      lastMsg.voiceNoteDuration ? "🎵 Voice message" : lastMsg.content
                                    ) : (
                                      "Match opened"
                                    )}
                                  </p>
                                </div>
                              </div>

                              <div className="text-right flex flex-col justify-between items-end h-9">
                                <span className="text-[8px] text-[#617A92]/60 uppercase tracking-widest">{thread.lastActive}</span>
                                {isUnread && (
                                  <span className="w-2 h-2 rounded-full bg-[#C5A880]" />
                                )}
                              </div>
                            </div>
                          );
                        })}
                    </div>
                  </div>

                  {/* Messaging screen area */}
                  <div className="flex-grow flex flex-col h-full bg-white relative">
                    {activeChat ? (
                      <>
                        {/* Chat header */}
                        <div className="h-16 border-b border-[#E9EEF2] flex items-center justify-between px-6 bg-white shrink-0">
                          <div className="flex items-center gap-3 text-left">
                            <img src={activeChat.user.images[0]} alt={activeChat.user.name} className="w-9 h-9 rounded-full object-cover" />
                            <div>
                              <h4 className="text-xs font-bold text-[#1C1E21] flex items-center gap-1.5">
                                {activeChat.user.name}
                                {activeChat.user.verified && <Star className="w-3 text-[#C5A880] fill-current" />}
                              </h4>
                              <p className="text-[9px] text-[#6B8A84] font-medium uppercase tracking-wider mt-0.5">
                                {activeChat.isTyping ? "Typing..." : "Secure alignment online"}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => startVideoCall(activeChat.user)}
                              className="p-2 hover:bg-[#FAFAF8] rounded-full text-[#617A92] hover:text-[#C5A880] transition-colors"
                            >
                              <Video className="w-4.5 h-4.5" />
                            </button>
                            <button
                              onClick={() => togglePinChat(activeChat.id)}
                              title="Pin Chat"
                              className={`p-2 rounded-full text-[#617A92] hover:bg-[#FAFAF8] ${activeChat.isPinned ? "text-[#C5A880]" : ""}`}
                            >
                              <Star className="w-4.5 h-4.5" />
                            </button>
                            <button
                              onClick={() => toggleArchiveChat(activeChat.id)}
                              title="Archive Chat"
                              className={`p-2 rounded-full text-[#617A92] hover:bg-[#FAFAF8] ${activeChat.isArchived ? "text-[#6B8A84]" : ""}`}
                            >
                              <Lock className="w-4.5 h-4.5" />
                            </button>
                          </div>
                        </div>

                        {/* Messages logs stream */}
                        <div className="flex-grow p-6 overflow-y-auto bg-[#FAFAF8] space-y-4">
                          {activeChat.messages.map((msg) => {
                            const isMe = msg.sender === "me";
                            return (
                              <div 
                                key={msg.id}
                                className={`flex flex-col ${isMe ? "items-end text-right" : "items-start text-left"}`}
                              >
                                <div className="max-w-[70%] group relative">
                                  {/* Custom reactions options on hover */}
                                  <div className="absolute -top-6 hidden group-hover:flex gap-1 bg-white border border-[#DCE5EC] rounded-full p-1 shadow-md z-15">
                                    {["❤️", "✨", "☕", "🥂"].map((emoji) => (
                                      <button 
                                        key={emoji}
                                        onClick={() => addReaction(activeChat.id, msg.id, emoji)}
                                        className="hover:scale-110 text-xs px-1"
                                      >
                                        {emoji}
                                      </button>
                                    ))}
                                  </div>

                                  <div 
                                    className={`p-3.5 rounded-sm text-xs leading-relaxed border shadow-sm relative ${
                                      isMe 
                                        ? "bg-[#1C1E21] border-[#1C1E21] text-white" 
                                        : "bg-white border-[#E9EEF2] text-[#1C1E21]"
                                    }`}
                                  >
                                    {/* Voice note simulation player */}
                                    {msg.voiceNoteDuration ? (
                                      <div className="flex items-center gap-3">
                                        <button
                                          onClick={() => setPlayingVoiceNote(playingVoiceNote === msg.id ? null : msg.id)}
                                          className="p-1.5 bg-[#C5A880] text-white rounded-full"
                                        >
                                          {playingVoiceNote === msg.id ? <Pause className="w-3 h-3 fill-current" /> : <Play className="w-3 h-3 fill-current" />}
                                        </button>
                                        <div className="w-24 h-4 flex items-center gap-0.5">
                                          {[...Array(12)].map((_, i) => (
                                            <div 
                                              key={i} 
                                              className={`w-0.5 bg-current rounded-full transition-all ${
                                                playingVoiceNote === msg.id 
                                                  ? "animate-pulse" 
                                                  : "opacity-40"
                                              }`} 
                                              style={{ height: `${Math.random() * 100}%` }}
                                            />
                                          ))}
                                        </div>
                                        <span className="text-[10px] font-mono opacity-80">{msg.voiceNoteDuration}</span>
                                      </div>
                                    ) : (
                                      msg.content
                                    )}

                                    {/* Custom reaction display */}
                                    {msg.reaction && (
                                      <span className="absolute -bottom-2 -right-2 bg-white border border-[#DCE5EC] rounded-full px-1 py-0.5 text-[9px] shadow-sm">
                                        {msg.reaction}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1.5 mt-1">
                                  <span className="text-[8px] text-[#617A92]/60 uppercase tracking-widest">{msg.timestamp}</span>
                                  {isMe && (
                                    <span className="text-[8px] text-[#C5A880] uppercase tracking-widest">
                                      {msg.status === "read" ? "Read" : msg.status === "delivered" ? "Delivered" : "Sent"}
                                    </span>
                                  )}
                                </div>
                              </div>
                            );
                          })}

                          {/* Typing indicator simulation dots */}
                          {activeChat.isTyping && (
                            <div className="flex flex-col items-start">
                              <div className="p-3.5 rounded-sm bg-white border border-[#E9EEF2] flex items-center gap-1 shadow-sm">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6B8A84] animate-bounce" style={{ animationDelay: "0ms" }} />
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6B8A84] animate-bounce" style={{ animationDelay: "150ms" }} />
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6B8A84] animate-bounce" style={{ animationDelay: "300ms" }} />
                              </div>
                            </div>
                          )}

                          <div ref={messagesEndRef} />
                        </div>

                        {/* Input bar */}
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!chatInput.trim()) return;
                            sendMessage(activeChat.id, chatInput);
                            setChatInput("");
                          }}
                          className="h-20 border-t border-[#E9EEF2] bg-white px-6 flex items-center gap-3 shrink-0"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              // Send a mock voice note attachment for visual demo
                              sendMessage(activeChat.id, "🎵 Voice Note Sent", undefined, "0:38");
                            }}
                            title="Attach Voice Note"
                            className="p-2.5 text-[#617A92] hover:text-[#C5A880] hover:bg-[#FAFAF8] rounded-full transition-colors"
                          >
                            <Volume2 className="w-4.5 h-4.5" />
                          </button>
                          
                          <input
                            type="text"
                            placeholder="Draft encrypted reply..."
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            className="flex-grow px-4 py-3 bg-[#F5F5F3] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-xs text-[#1C1E21] transition-all"
                          />

                          <button
                            type="submit"
                            className="p-2.5 bg-[#1C1E21] hover:bg-[#C5A880] text-white rounded-sm transition-colors cursor-pointer"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                        </form>
                      </>
                    ) : (
                      <div className="flex-grow flex flex-col items-center justify-center text-center p-8 bg-[#FAFAF8]">
                        <MessageSquare className="w-10 h-10 text-[#C5A880] mb-4" />
                        <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-2">No Active Thread</h3>
                        <p className="text-xs text-[#617A92] font-light max-w-xs leading-relaxed">
                          Select a high-compatibility chat conversation from the list panel to review mutual alignment.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 6: LIKES YOU & VISITORS (Premium obfuscation layer check) */}
              {activeTab === "likes" && (
                <div className="space-y-8 text-left">
                  <div className="border-b border-[#E9EEF2] pb-4">
                    <h2 className="font-serif text-xl font-light text-[#1C1E21]">Aura Compatibility Logs</h2>
                    <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Review profile visits & mutual alliances</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Visitors list panel */}
                    <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm">
                      <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-6">Recent Profile Visitors</h3>
                      <div className="grid grid-cols-2 gap-4">
                        {visitors.map((p) => (
                          <div key={p.id} className="p-3 bg-[#FAFAF8] border border-[#E9EEF2] rounded-sm flex flex-col items-center text-center">
                            <img src={p.images[0]} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
                            <h4 className="text-xs font-bold text-[#1C1E21] mt-3">{p.name.split(" ")[0]}</h4>
                            <span className="text-[8px] text-[#617A92] uppercase tracking-wider mt-1">{p.location.split(",")[0]}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Liked You panel (Blurs details unless VIP subscription upgraded) */}
                    <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm relative overflow-hidden">
                      <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-6">Refined Members Liked You</h3>
                      
                      <div className={`grid grid-cols-2 gap-4 ${currentUser.membership !== "vip" ? "blur-md pointer-events-none select-none" : ""}`}>
                        {likesYou.map((p) => (
                          <div key={p.id} className="p-3 bg-[#FAFAF8] border border-[#E9EEF2] rounded-sm flex flex-col items-center text-center">
                            <img src={p.images[0]} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
                            <h4 className="text-xs font-bold text-[#1C1E21] mt-3">{p.name}</h4>
                            <span className="text-[9px] text-[#C5A880] font-semibold tracking-wider mt-1">{p.compatibility}% Align</span>
                          </div>
                        ))}
                      </div>

                      {/* Obfuscation locker layer for non-subscribers */}
                      {currentUser.membership !== "vip" && (
                        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex flex-col items-center justify-center text-center p-6">
                          <Unlock className="w-10 h-10 text-[#C5A880] mb-4" />
                          <h4 className="font-serif text-lg font-light text-[#1C1E21] mb-2">Upgrade to Aura Luxe VIP</h4>
                          <p className="text-xs text-[#617A92] leading-relaxed max-w-xs mb-6 font-light">
                            Unlock compatibility logs to see which high-caliber members liked your profile and initiate direct contact.
                          </p>
                          <button
                            onClick={() => navigateTo("membership")}
                            className="px-6 py-3 bg-[#1C1E21] hover:bg-[#C5A880] text-white text-xs font-semibold uppercase tracking-widest rounded-sm transition-colors shadow-md"
                          >
                            Explore VIP Membership
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 7: PROFILE VIEW & BUILDER EDIT */}
              {activeTab === "profile" && (
                <div className="max-w-2xl mx-auto space-y-8 text-left">
                  <div className="border-b border-[#E9EEF2] pb-4 flex items-center justify-between">
                    <div>
                      <h2 className="font-serif text-xl font-light text-[#1C1E21]">Personal Aura Card</h2>
                      <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Review how you appear inside the circle</p>
                    </div>

                    <button
                      onClick={() => navigateTo("profile/edit")}
                      className="px-4 py-2 border border-[#DCE5EC] hover:border-[#6B8A84] rounded-sm text-[10px] font-semibold uppercase tracking-widest text-[#617A92] hover:text-[#1C1E21] transition-colors"
                    >
                      Edit Bio Card
                    </button>
                  </div>

                  <div className="bg-white border border-[#E9EEF2] rounded-sm overflow-hidden shadow-xl">
                    <div className="aspect-[16/10] w-full bg-slate-900 relative">
                      <img src={currentUser.images[0]} alt={currentUser.name} className="w-full h-full object-cover grayscale-[10%]" />
                      <div className="absolute top-6 left-6 z-20 bg-white/85 backdrop-blur-md px-3.5 py-2 rounded-full border border-[#DCE5EC] text-xs flex items-center gap-2 text-[#1C1E21]">
                        <Star className="w-3.5 h-3.5 text-[#C5A880] fill-current" />
                        <span>VIP Member Circle</span>
                      </div>
                    </div>

                    <div className="p-8">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-serif text-2xl font-light text-[#1C1E21] flex items-center gap-2">
                          {currentUser.name}, {currentUser.age}
                          {currentUser.verified === "verified" && (
                            <Star className="w-4 h-4 text-[#C5A880] fill-current" />
                          )}
                        </h3>
                        <span className="text-xs font-semibold text-[#6B8A84] uppercase tracking-widest">{currentUser.profession}</span>
                      </div>

                      <p className="text-xs text-[#617A92] leading-relaxed font-light mb-8 max-w-xl">
                        {currentUser.bio}
                      </p>

                      <div className="grid grid-cols-2 gap-6 border-t border-b border-[#E9EEF2] py-6 mb-8 text-left">
                        <div>
                          <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Location Location</span>
                          <span className="text-xs font-semibold text-[#1C1E21] mt-0.5 block">{currentUser.location}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Vocation / Career</span>
                          <span className="text-xs font-semibold text-[#1C1E21] mt-0.5 block">{currentUser.profession}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Education</span>
                          <span className="text-xs font-semibold text-[#1C1E21] mt-0.5 block">{currentUser.education}</span>
                        </div>
                        <div>
                          <span className="text-[8px] text-[#617A92] tracking-wider uppercase block">Relationship Goals</span>
                          <span className="text-xs font-semibold text-[#1C1E21] mt-0.5 block">{currentUser.relationshipGoals}</span>
                        </div>
                      </div>

                      <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-3">Aesthetic Interest Tags</span>
                      <div className="flex flex-wrap gap-2">
                        {currentUser.interests.map((tag, i) => (
                          <span key={i} className="text-[10px] px-3.5 py-1.5 bg-[#FAFAF8] rounded-full border border-[#DCE5EC] text-[#4D6474]">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 8: PROFILE EDIT FORM */}
              {activeTab === "profile/edit" && (
                <div className="max-w-xl mx-auto space-y-8 text-left">
                  <div className="border-b border-[#E9EEF2] pb-4">
                    <h2 className="font-serif text-xl font-light text-[#1C1E21]">Modify Aura Bio Card</h2>
                    <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Configure matching descriptors</p>
                  </div>

                  <form 
                    onSubmit={(e) => {
                      e.preventDefault();
                      updateCurrentUser({ profession, bio });
                      triggerConfetti();
                      navigateTo("profile");
                    }}
                    className="bg-white border border-[#DCE5EC] rounded-sm p-8 shadow-xl space-y-5"
                  >
                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">Full Name</label>
                      <input
                        type="text"
                        disabled
                        value={currentUser.name}
                        className="w-full px-4 py-3 text-xs bg-[#F5F5F3] border border-[#DCE5EC] rounded-sm outline-none text-slate-400"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">Profession / Vocation</label>
                      <input
                        type="text"
                        required
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        className="w-full px-4 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21] transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">Biography</label>
                      <textarea
                        rows={4}
                        required
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full px-4 py-3 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21] transition-all resize-none leading-relaxed"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#1C1E21] hover:bg-[#C5A880] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md cursor-pointer"
                    >
                      Save Configuration Card
                    </button>
                  </form>
                </div>
              )}

              {/* TAB 9: MEMBERSHIP LIST & UPGRADE CHECKOUT */}
              {activeTab === "membership" && (
                <div className="space-y-8 text-left">
                  <div className="border-b border-[#E9EEF2] pb-4">
                    <h2 className="font-serif text-xl font-light text-[#1C1E21]">Membership Circle Status</h2>
                    <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Review active billing coordinates</p>
                  </div>

                  <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* VIP tier */}
                    <div className="bg-white border border-[#E9EEF2] rounded-sm p-8 shadow-sm flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] tracking-widest text-[#C5A880] uppercase font-semibold">Luxe Tier</span>
                        <h3 className="font-serif text-xl font-light text-[#1C1E21] mt-2 mb-6">Aura VIP Card</h3>
                        <p className="text-2xl font-serif font-light text-[#1C1E21] mb-6">£149 / month</p>
                        <div className="h-[1px] bg-[#E9EEF2] mb-6" />
                        <ul className="text-xs text-[#617A92] font-light flex flex-col gap-4 mb-8">
                          <li className="flex items-center gap-3">
                            <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Unlimited swiping deck actions
                          </li>
                          <li className="flex items-center gap-3">
                            <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Video & Voice Call capability
                          </li>
                          <li className="flex items-center gap-3">
                            <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> RSVP offline Salons & Gatherings
                          </li>
                          <li className="flex items-center gap-3">
                            <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Visitors visibility unblurred
                          </li>
                        </ul>
                      </div>

                      {currentUser.membership === "vip" ? (
                        <div className="w-full text-center py-4.5 bg-[#E9F4F0] text-[#6B8A84] rounded-sm text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 border border-[#6B8A84]/20">
                          <Check className="w-4 h-4" /> Active VIP Membership
                        </div>
                      ) : (
                        <button
                          onClick={() => navigateTo("checkout")}
                          className="w-full py-4.5 bg-[#1C1E21] hover:bg-[#C5A880] text-white text-xs font-semibold uppercase tracking-widest rounded-sm transition-all shadow-md text-center cursor-pointer"
                        >
                          Upgrade to VIP Card
                        </button>
                      )}
                    </div>

                    {/* BESPOKE CONCIERGE tier */}
                    <div className="bg-[#1C1E21] text-white rounded-sm p-8 shadow-md flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] tracking-widest text-[#C5A880] uppercase font-semibold">Elite Tier</span>
                        <h3 className="font-serif text-xl font-light text-[#FAFAF8] mt-2 mb-6">Aura Reserve Concierge</h3>
                        <p className="text-2xl font-serif font-light text-[#FAFAF8] mb-6">£399 / month</p>
                        <div className="h-[1px] bg-white/10 mb-6" />
                        <ul className="text-xs text-white/70 font-light flex flex-col gap-4 mb-8">
                          <li className="flex items-center gap-3">
                            <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Dedicated Human Matchmaker advisor
                          </li>
                          <li className="flex items-center gap-3">
                            <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Double-blind outreach coordinates
                          </li>
                          <li className="flex items-center gap-3">
                            <Heart className="w-3.5 h-3.5 text-[#C5A880] fill-current" /> Private VIP transport support
                          </li>
                        </ul>
                      </div>

                      <button
                        onClick={() => {
                          logAction("Bespoke Reserve Concierge consultation requested", "success");
                          triggerConfetti();
                        }}
                        className="w-full py-4.5 bg-white hover:bg-[#C5A880] text-[#1C1E21] hover:text-white text-xs font-semibold uppercase tracking-widest rounded-sm transition-all text-center cursor-pointer"
                      >
                        Request Reserve consultation
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 10: CHECKOUT SYSTEM DEMO */}
              {activeTab === "checkout" && (
                <div className="max-w-md mx-auto space-y-8 text-left">
                  <div className="border-b border-[#E9EEF2] pb-4">
                    <h2 className="font-serif text-xl font-light text-[#1C1E21]">Upgrade Payment Drawer</h2>
                    <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Stripe Gateway Integration Mockup</p>
                  </div>

                  {!checkoutSuccess ? (
                    <form 
                      onSubmit={handleCheckout}
                      className="bg-white border border-[#DCE5EC] rounded-sm p-8 shadow-xl space-y-5"
                    >
                      <div className="flex items-center justify-between bg-[#FAFAF8] border border-[#DCE5EC] p-4 rounded-sm">
                        <div>
                          <span className="text-[10px] text-[#617A92] uppercase block">Selected Level</span>
                          <strong className="text-xs font-semibold text-[#1C1E21]">Aura VIP Luxe Subscription</strong>
                        </div>
                        <strong className="text-sm font-serif text-[#C5A880]">£149/mo</strong>
                      </div>

                      {/* Card input field */}
                      <div>
                        <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">Credit Card Number</label>
                        <div className="relative">
                          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#617A92]">
                            <CreditCard className="w-4 h-4" />
                          </span>
                          <input
                            type="text"
                            required
                            placeholder="4000 1234 5678 9010"
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            className="w-full pl-10 pr-4 py-3.5 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21]"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">Expiration Date</label>
                          <input
                            type="text"
                            required
                            placeholder="MM / YY"
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            className="w-full px-4 py-3.5 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21] text-center"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] tracking-widest font-semibold uppercase text-[#617A92] block mb-1.5">Security Code (CVC)</label>
                          <input
                            type="password"
                            required
                            placeholder="•••"
                            maxLength={3}
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            className="w-full px-4 py-3.5 text-xs bg-[#F8F7F4] border border-[#DCE5EC] focus:border-[#C5A880] focus:bg-white rounded-sm outline-none text-[#1C1E21] text-center"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={checkoutLoading}
                        className="w-full py-4.5 bg-[#1C1E21] hover:bg-[#6B8A84] text-white text-xs font-semibold uppercase tracking-[0.2em] rounded-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {checkoutLoading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        ) : (
                          "Authorize Security Payment"
                        )}
                      </button>
                    </form>
                  ) : (
                    <div className="bg-white border border-[#DCE5EC] rounded-sm p-8 text-center shadow-xl">
                      <CheckCircle className="w-12 h-12 text-[#6B8A84] mx-auto mb-4" />
                      <h3 className="font-serif text-xl font-light text-[#1C1E21] mb-2">Upgrade Authorized</h3>
                      <p className="text-xs text-[#617A92] font-light leading-relaxed mb-6 max-w-xs mx-auto">
                        Your billing card coordinate has been validated. The system has unlocked all VIP indicators across your profile.
                      </p>
                      <button
                        onClick={() => navigateTo("home")}
                        className="text-xs font-semibold tracking-widest uppercase text-white bg-[#1C1E21] hover:bg-[#C5A880] py-3 px-6 rounded-sm w-full transition-colors"
                      >
                        Return to Aura Board
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 11: SETTINGS (ACCOUNT, PRIVACY, SECURITY LOGIC DETAILED DEMOS) */}
              {activeTab.startsWith("settings") && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                  {/* Settings left submenu */}
                  <div className="lg:col-span-3 space-y-2">
                    <span className="text-[8px] tracking-[0.2em] uppercase font-semibold text-[#617A92] block mb-3 pl-2">System Config</span>
                    <button
                      onClick={() => navigateTo("settings/account")}
                      className={`w-full text-left px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors ${
                        activeTab === "settings/account" ? "bg-white border border-[#DCE5EC] font-bold text-[#1C1E21]" : "text-[#617A92] hover:text-[#1C1E21]"
                      }`}
                    >
                      Account Controls
                    </button>
                    <button
                      onClick={() => navigateTo("settings/privacy")}
                      className={`w-full text-left px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors ${
                        activeTab === "settings/privacy" ? "bg-white border border-[#DCE5EC] font-bold text-[#1C1E21]" : "text-[#617A92] hover:text-[#1C1E21]"
                      }`}
                    >
                      Privacy & Obfuscation
                    </button>
                    <button
                      onClick={() => navigateTo("settings/security")}
                      className={`w-full text-left px-4 py-2.5 rounded-sm text-xs font-semibold uppercase tracking-wider transition-colors ${
                        activeTab === "settings/security" ? "bg-white border border-[#DCE5EC] font-bold text-[#1C1E21]" : "text-[#617A92] hover:text-[#1C1E21]"
                      }`}
                    >
                      Block List / Access
                    </button>
                  </div>

                  {/* Settings right contents */}
                  <div className="lg:col-span-9 bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm">
                    {activeTab === "settings/account" && (
                      <div className="space-y-6">
                        <h3 className="font-serif text-lg font-light text-[#1C1E21] border-b border-[#E9EEF2] pb-3">Account Configuration</h3>
                        
                        {/* Profile visibility toggle */}
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xs font-semibold text-[#1C1E21]">Profile Search Visibility</span>
                            <p className="text-[10px] text-[#617A92] font-light leading-normal mt-0.5 max-w-sm">
                              Toggling hide profile removes you completely from the discover deck selection of other members.
                            </p>
                          </div>
                          <button
                            onClick={() => {
                              updateCurrentUser({ hidden: !currentUser.hidden });
                              logAction(`Profile hidden status toggled: ${!currentUser.hidden}`, "warning");
                            }}
                            className={`px-4 py-1.5 rounded-sm text-[9px] font-semibold uppercase tracking-wider border transition-colors ${
                              currentUser.hidden ? "bg-amber-100 border-amber-300 text-amber-600" : "bg-[#FAFAF8] border-[#DCE5EC]"
                            }`}
                          >
                            {currentUser.hidden ? "Hidden Mode" : "Visible"}
                          </button>
                        </div>

                        <div className="h-[1px] bg-[#E9EEF2]" />

                        {/* Disable account */}
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xs font-semibold text-[#1C1E21]">Disable Matching Vault</span>
                            <p className="text-[10px] text-[#617A92] font-light leading-normal mt-0.5 max-w-sm">
                              Suspends all matching cycles. You will not receive weekly alignment suggestions. Re-enable anytime.
                            </p>
                          </div>
                          <button
                            onClick={handleDisableAccount}
                            className="px-4 py-1.5 border border-[#DCE5EC] hover:bg-amber-50 hover:text-amber-600 rounded-sm text-[9px] font-semibold uppercase tracking-wider text-[#617A92]"
                          >
                            Disable Vault
                          </button>
                        </div>

                        <div className="h-[1px] bg-[#E9EEF2]" />

                        {/* Delete account */}
                        <div className="flex items-center justify-between text-left">
                          <div>
                            <span className="text-xs font-semibold text-red-500">Purge Aura Account</span>
                            <p className="text-[10px] text-[#617A92] font-light leading-normal mt-0.5 max-w-sm">
                              Permanently erase matching statistics, uploaded graphics, conversations, and identity keys from database cache.
                            </p>
                          </div>
                          <button
                            onClick={handleDeleteAccount}
                            className="px-4 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-sm text-[9px] font-semibold uppercase tracking-wider shadow-sm cursor-pointer"
                          >
                            Erase Permanently
                          </button>
                        </div>
                      </div>
                    )}

                    {activeTab === "settings/privacy" && (
                      <div className="space-y-6">
                        <h3 className="font-serif text-lg font-light text-[#1C1E21] border-b border-[#E9EEF2] pb-3">Privacy & Obfuscation Filters</h3>
                        
                        <div className="space-y-4">
                          <div className="flex items-start gap-3">
                            <input 
                              type="checkbox" 
                              id="c1" 
                              defaultChecked 
                              onChange={(e) => {
                                logAction(`Obfuscate profile photo toggle: ${e.target.checked}`, "info");
                              }}
                              className="mt-1 accent-[#C5A880] cursor-pointer" 
                            />
                            <label htmlFor="c1" className="text-xs text-[#1C1E21] leading-relaxed cursor-pointer select-none">
                              <strong>Obfuscate Gallery (Artist Blur)</strong>
                              <span className="text-[10px] text-[#617A92] font-light block leading-normal mt-0.5">
                                Apply an elegant artistic blur to your portrait stack until connection requests are mutually approved.
                              </span>
                            </label>
                          </div>

                          <div className="flex items-start gap-3">
                            <input 
                              type="checkbox" 
                              id="c2" 
                              defaultChecked 
                              onChange={(e) => {
                                logAction(`Read receipts privacy toggle: ${e.target.checked}`, "info");
                              }}
                              className="mt-1 accent-[#C5A880] cursor-pointer" 
                            />
                            <label htmlFor="c2" className="text-xs text-[#1C1E21] leading-relaxed cursor-pointer select-none">
                              <strong>Transmit Read Receipts</strong>
                              <span className="text-[10px] text-[#617A92] font-light block leading-normal mt-0.5">
                                Display read receipts checking markers in active chat dialogues. Disable to browse replies anonymously.
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "settings/security" && (
                      <div className="space-y-6">
                        <h3 className="font-serif text-lg font-light text-[#1C1E21] border-b border-[#E9EEF2] pb-3">Access Security & Block List</h3>
                        
                        <div>
                          <span className="text-xs font-semibold text-[#1C1E21] block mb-3">Blocked Aura Profiles</span>
                          {blockedUsers.length === 0 ? (
                            <p className="text-xs text-[#617A92] font-light italic">No profiles blocked in this coordinate circle.</p>
                          ) : (
                            <div className="space-y-2">
                              {blockedUsers.map((id) => (
                                <div key={id} className="flex items-center justify-between p-3 bg-[#FAFAF8] border border-[#E9EEF2] rounded-sm">
                                  <span className="text-xs text-[#1C1E21]">User Account ID: {id}</span>
                                  <span className="text-[8px] uppercase tracking-wider font-semibold text-red-500 bg-red-50 px-2 py-1 rounded-full border border-red-200">Blocked</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}

        </main>
      </div>

      {/* 4. MOBILE BOTTOM NAVIGATION (iOS Native App Layout) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#E9EEF2] md:hidden flex items-center justify-around h-16 z-50 px-4">
        <button 
          onClick={() => navigateTo("home")}
          className={`flex flex-col items-center justify-center p-2 text-xs uppercase font-semibold transition-colors ${activeTab === "home" ? "text-[#C5A880]" : "text-[#617A92]"}`}
        >
          <Sparkles className="w-5 h-5 mb-0.5" />
          <span className="text-[8px] tracking-wide">Board</span>
        </button>

        <button 
          onClick={() => navigateTo("discover")}
          className={`flex flex-col items-center justify-center p-2 text-xs uppercase font-semibold transition-colors ${activeTab === "discover" ? "text-[#6B8A84]" : "text-[#617A92]"}`}
        >
          <Compass className="w-5 h-5 mb-0.5" />
          <span className="text-[8px] tracking-wide">Discover</span>
        </button>

        <button 
          onClick={() => navigateTo("messages")}
          className={`flex flex-col items-center justify-center p-2 text-xs uppercase font-semibold transition-colors relative ${activeTab === "messages" ? "text-[#1C1E21]" : "text-[#617A92]"}`}
        >
          <MessageSquare className="w-5 h-5 mb-0.5" />
          <span className="text-[8px] tracking-wide">Chats</span>
        </button>

        <button 
          onClick={() => navigateTo("likes")}
          className={`flex flex-col items-center justify-center p-2 text-xs uppercase font-semibold transition-colors ${activeTab === "likes" ? "text-[#C5A880]" : "text-[#617A92]"}`}
        >
          <Heart className="w-5 h-5 mb-0.5" />
          <span className="text-[8px] tracking-wide">Likes</span>
        </button>

        <button 
          onClick={() => navigateTo("profile")}
          className={`flex flex-col items-center justify-center p-2 text-xs uppercase font-semibold transition-colors ${activeTab === "profile" ? "text-[#1C1E21]" : "text-[#617A92]"}`}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[8px] tracking-wide">Profile</span>
        </button>
      </nav>

      {/* 5. MOCK VIDEO / VOICE CALL DISPLAY OVERLAY */}
      <AnimatePresence>
        {videoCallActive && videoCallUser && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[99999] flex flex-col justify-between p-8 text-white text-center font-sans"
          >
            {/* Top caller header */}
            <div className="flex items-center justify-between text-white/75 relative z-10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#6B8A84]" />
                <span className="text-xs uppercase tracking-widest">Encrypted Video Alignment</span>
              </div>
              <div className="text-xs font-mono">{formatCallTime(videoCallTimer)}</div>
            </div>

            {/* Video stream container */}
            <div className="relative flex-grow flex items-center justify-center my-8">
              {/* Remote user simulation full frame */}
              <div className="absolute inset-0 rounded-sm overflow-hidden bg-zinc-900 border border-white/10">
                <img 
                  src={videoCallUser.images[0]} 
                  alt={videoCallUser.name} 
                  className="w-full h-full object-cover opacity-80"
                />
              </div>

              {/* Local user camera overlay PIP bottom right */}
              <div className="absolute bottom-6 right-6 w-32 aspect-[3/4] bg-zinc-800 border-2 border-white/20 rounded-sm overflow-hidden shadow-2xl z-20">
                <img 
                  src={currentUser.images[0]} 
                  alt="Alexander" 
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Caller banner floating */}
              <div className="absolute top-6 z-10 bg-black/55 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 text-center">
                <h3 className="font-serif text-lg font-light">{videoCallUser.name}</h3>
                <p className="text-[9px] uppercase tracking-wider text-emerald-400 mt-0.5">Stream Quality 1080p 60fps</p>
              </div>
            </div>

            {/* Controller toolbar buttons */}
            <div className="flex items-center justify-center gap-6 relative z-10">
              <button
                onClick={() => setVideoCallMuted(!videoCallMuted)}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                  videoCallMuted ? "bg-amber-400 border-amber-500 text-black" : "bg-white/15 border-white/20 text-white"
                }`}
              >
                <Volume2 className="w-5 h-5" />
              </button>

              <button
                onClick={() => {
                  setVideoCallActive(false);
                  logAction(`Video call with ${videoCallUser.name} terminated by hang-up.`, "info");
                }}
                className="w-14 h-14 rounded-full bg-red-500 border border-red-600 text-white flex items-center justify-center hover:bg-red-600 shadow-lg cursor-pointer"
              >
                <Phone className="w-6 h-6 rotate-[135deg] fill-current" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. INSTAGRAM STORIES MULTIMEDIA DRAWER */}
      <AnimatePresence>
        {activeStoryIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStoryIdx(null)}
            className="fixed inset-0 bg-black/95 z-[999999] flex flex-col justify-between p-6 cursor-pointer"
          >
            {/* Top indicator lines */}
            <div className="flex gap-1.5 w-full max-w-md mx-auto pt-2 shrink-0">
              {stories.map((s, i) => (
                <div key={s.id} className="h-1 bg-white/25 rounded-full flex-grow overflow-hidden">
                  <div 
                    className="h-full bg-white transition-all duration-300"
                    style={{ width: i === activeStoryIdx ? "100%" : i < activeStoryIdx ? "100%" : "0%" }}
                  />
                </div>
              ))}
            </div>

            {/* Story frame content */}
            <div className="flex-grow max-w-md w-full mx-auto flex items-center justify-center my-6 relative bg-zinc-900 rounded-sm overflow-hidden border border-white/5 shadow-2xl">
              <img src={stories[activeStoryIdx].media} alt="Story content" className="w-full h-full object-cover" />
              
              {/* Creator details overlay */}
              <div className="absolute top-6 left-6 flex items-center gap-3 text-white">
                <img src={stories[activeStoryIdx].user.images[0]} alt="avatar" className="w-9 h-9 rounded-full object-cover border border-white/20" />
                <div className="text-left">
                  <h4 className="text-xs font-bold flex items-center gap-1">
                    {stories[activeStoryIdx].user.name}
                    <Star className="w-3 h-3 text-[#C5A880] fill-current" />
                  </h4>
                  <span className="text-[8px] text-white/60 tracking-wider uppercase">{stories[activeStoryIdx].timestamp}</span>
                </div>
              </div>
            </div>

            {/* Bottom prompt */}
            <div className="text-center text-[10px] text-white/50 tracking-widest uppercase shrink-0 pb-4">
              Tap anywhere to return
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
