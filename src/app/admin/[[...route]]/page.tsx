"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell 
} from "recharts";
import { 
  Users, AlertOctagon, Activity, Star, Check, X, ShieldAlert, 
  ArrowLeft, RefreshCw, BarChart2, Radio, Lock, Unlock, Database 
} from "lucide-react";
import { useDemo, Profile } from "@/context/DemoContext";

export default function AdminController() {
  const pathname = usePathname();
  const router = useRouter();
  const subRoute = pathname.replace("/admin", "").replace(/^\//, "");

  const { 
    discoverDeck, reports, systemLogs, verificationQueue, 
    suspendUser, restoreUser, approveVerification, rejectVerification,
    logAction, triggerConfetti
  } = useDemo();

  const [activeTab, setActiveTab] = useState(subRoute || "overview");

  useEffect(() => {
    setActiveTab(subRoute || "overview");
  }, [subRoute]);

  const navigateTo = (tabName: string) => {
    setActiveTab(tabName);
    if (tabName === "overview") {
      router.push("/admin");
    } else {
      router.push(`/admin/${tabName}`);
    }
  };

  // Recharts analytic datasets
  const registrationData = [
    { name: "Mon", Users: 24, Subscriptions: 12 },
    { name: "Tue", Users: 35, Subscriptions: 18 },
    { name: "Wed", Users: 42, Subscriptions: 25 },
    { name: "Thu", Users: 51, Subscriptions: 32 },
    { name: "Fri", Users: 68, Subscriptions: 40 },
    { name: "Sat", Users: 90, Subscriptions: 55 },
    { name: "Sun", Users: 120, Subscriptions: 75 }
  ];

  const distributionData = [
    { name: "Essential Tier", value: 65, color: "#617A92" },
    { name: "Luxe VIP", value: 30, color: "#C5A880" },
    { name: "Elite Reserve", value: 5, color: "#1C1E21" }
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#1C1E21] font-sans flex flex-col md:flex-row relative">
      
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-[#E9EEF2] hidden md:flex flex-col p-6 h-screen sticky top-0">
        <div>
          {/* Back button */}
          <Link href="/dashboard" className="flex items-center gap-2 mb-8 text-xs font-semibold uppercase tracking-widest text-[#617A92] hover:text-[#1C1E21] transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Return to App
          </Link>

          {/* Logo Title */}
          <div className="flex items-center gap-2 mb-8">
            <div className="w-7 h-7 rounded-full border border-[#C5A880] flex items-center justify-center bg-white shadow-sm">
              <div className="w-3.5 h-3.5 rounded-full bg-[#1C1E21]" />
            </div>
            <span className="font-serif text-sm tracking-[0.2em] font-semibold text-[#1C1E21] uppercase">AURA SECURITY</span>
          </div>

          <nav className="space-y-1.5">
            <button
              onClick={() => navigateTo("overview")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "overview" ? "bg-[#1C1E21] text-white" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Activity className="w-4 h-4" />
              Executive Panel
            </button>

            <button
              onClick={() => navigateTo("users")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "users" ? "bg-[#1C1E21] text-white" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <Users className="w-4 h-4" />
              User Profiles
            </button>

            <button
              onClick={() => navigateTo("moderation")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "moderation" ? "bg-[#1C1E21] text-white" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Star className="w-4 h-4 text-[#C5A880]" />
                Verifications
              </div>
              {verificationQueue.length > 0 && (
                <span className="px-2 py-0.5 bg-[#C5A880] text-white rounded-full text-[8px] font-bold">{verificationQueue.length}</span>
              )}
            </button>

            <button
              onClick={() => navigateTo("reports")}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "reports" ? "bg-[#1C1E21] text-white" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <div className="flex items-center gap-3">
                <AlertOctagon className="w-4 h-4 text-red-400" />
                Reports Board
              </div>
              {reports.filter(r => r.status === "pending").length > 0 && (
                <span className="px-2 py-0.5 bg-red-400 text-white rounded-full text-[8px] font-bold">
                  {reports.filter(r => r.status === "pending").length}
                </span>
              )}
            </button>

            <button
              onClick={() => navigateTo("analytics")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest transition-all ${
                activeTab === "analytics" ? "bg-[#1C1E21] text-white" : "text-[#617A92] hover:bg-[#FAFAF8] hover:text-[#1C1E21]"
              }`}
            >
              <BarChart2 className="w-4 h-4" />
              BI Metrics
            </button>
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-[#E9EEF2]">
          <div className="flex items-center gap-2 text-[10px] tracking-wide text-[#617A92] font-semibold uppercase">
            <Database className="w-3.5 h-3.5 text-[#6B8A84]" />
            Node Connected
          </div>
          <span className="text-[8px] text-[#617A92] block mt-1.5 font-mono">Build v2.46.90-Prod</span>
        </div>
      </aside>

      {/* Main Admin Controller Panel */}
      <div className="flex-grow flex flex-col min-w-0">
        
        {/* Header */}
        <header className="h-20 bg-white border-b border-[#E9EEF2] flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-4">
            <h2 className="text-sm font-serif tracking-widest font-semibold uppercase md:hidden">AURA DIRECT</h2>
            <div className="hidden md:flex items-center gap-2 text-xs font-medium text-[#617A92]">
              <span>Executive Security Desk</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard"
              className="text-[10px] tracking-widest font-semibold uppercase px-4 py-2 border border-[#DCE5EC] hover:border-[#6B8A84] hover:bg-[#F5F5F3] text-[#617A92] hover:text-[#1C1E21] rounded-sm transition-all"
            >
              User App View
            </Link>
          </div>
        </header>

        {/* Content Wrapper */}
        <main className="flex-grow p-6 sm:p-8 md:p-12 max-w-7xl mx-auto w-full relative z-10 text-left">
          
          {/* TAB 1: EXECUTIVE PANEL OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-10">
              
              {/* Heading */}
              <div>
                <span className="text-[10px] tracking-[0.3em] font-semibold text-[#C5A880] uppercase mb-1 block">System Summary</span>
                <h1 className="text-3xl font-light font-serif text-[#1C1E21]">Aura Executive Summary</h1>
              </div>

              {/* Stats overview cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm">
                  <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Total Members</span>
                  <p className="text-3xl font-serif font-light text-[#1C1E21]">{discoverDeck.length + 1}</p>
                  <p className="text-[8px] text-[#617A92] uppercase font-medium mt-3">Active verified nodes</p>
                </div>
                <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm">
                  <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Pending Validation</span>
                  <p className="text-3xl font-serif font-light text-[#C5A880]">{verificationQueue.length}</p>
                  <p className="text-[8px] text-[#617A92] uppercase font-medium mt-3">Photo audits queuing</p>
                </div>
                <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm">
                  <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Active Infractions</span>
                  <p className="text-3xl font-serif font-light text-red-400">{reports.filter(r => r.status === "pending").length}</p>
                  <p className="text-[8px] text-[#617A92] uppercase font-medium mt-3">User reports unresolved</p>
                </div>
                <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm">
                  <span className="text-[9px] tracking-widest text-[#617A92] uppercase font-semibold block mb-1">Revenue Aligned</span>
                  <p className="text-3xl font-serif font-light text-[#6B8A84]">£42,900</p>
                  <p className="text-[8px] text-[#617A92] uppercase font-medium mt-3">Monthly recurring billing</p>
                </div>
              </div>

              {/* Chart split grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Recharts chart block */}
                <div className="lg:col-span-8 bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm">
                  <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-6 text-left">System Growth (Daily registrations)</h3>
                  
                  <div className="w-full h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={registrationData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F3" />
                        <XAxis dataKey="name" stroke="#617A92" style={{ fontSize: "10px" }} />
                        <YAxis stroke="#617A92" style={{ fontSize: "10px" }} />
                        <Tooltip contentStyle={{ background: "#FAFAF8", border: "1px solid #DCE5EC" }} />
                        <Legend style={{ fontSize: "10px" }} />
                        <Line type="monotone" dataKey="Users" stroke="#C5A880" strokeWidth={2} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="Subscriptions" stroke="#6B8A84" strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Real-time system logs console */}
                <div className="lg:col-span-4 bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-4 flex items-center gap-2">
                      <Radio className="w-5 h-5 text-red-400 animate-pulse" />
                      Live Server Logs
                    </h3>
                    
                    <div className="space-y-3.5 h-64 overflow-y-auto no-scrollbar font-mono text-[9px] text-[#617A92] text-left">
                      {systemLogs.map((log) => (
                        <div key={log.id} className="border-b border-[#F5F5F3] pb-2 last:border-0">
                          <span className="text-slate-400 mr-2">[{log.timestamp}]</span>
                          <span className={`font-semibold ${
                            log.type === "success" ? "text-emerald-500" : log.type === "warning" ? "text-amber-500" : log.type === "error" ? "text-red-400" : "text-[#617A92]"
                          }`}>{log.event}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: USER PROFILES DIRECTORY */}
          {activeTab === "users" && (
            <div className="space-y-8">
              <div className="border-b border-[#E9EEF2] pb-4">
                <h2 className="font-serif text-xl font-light text-[#1C1E21]">Aura User Directory</h2>
                <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Configure role levels & status indicators</p>
              </div>

              {/* Table list */}
              <div className="bg-white border border-[#E9EEF2] rounded-sm shadow-sm overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#FAFAF8] border-b border-[#E9EEF2] text-[9px] tracking-widest text-[#617A92] uppercase font-semibold">
                    <tr>
                      <th className="p-4">Avatar / Name</th>
                      <th className="p-4">Profession</th>
                      <th className="p-4">Location</th>
                      <th className="p-4">Role Status</th>
                      <th className="p-4 text-right">Moderator Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9EEF2]">
                    {discoverDeck.map((profile) => (
                      <tr key={profile.id} className="hover:bg-[#FAFAF8] transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          <img src={profile.images[0]} alt={profile.name} className="w-9 h-9 rounded-full object-cover" />
                          <div>
                            <p className="font-bold text-[#1C1E21] flex items-center gap-1">
                              {profile.name}
                              {profile.verified && <Star className="w-3 h-3 text-[#C5A880] fill-current" />}
                            </p>
                            <span className="text-[9px] text-[#617A92]">{profile.id}</span>
                          </div>
                        </td>
                        <td className="p-4 text-[#617A92]">{profile.profession}</td>
                        <td className="p-4 text-[#617A92]">{profile.location}</td>
                        <td className="p-4">
                          <span className="text-[8px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#E9F4F0] text-[#6B8A84] border border-[#6B8A84]/25">
                            VIP Active
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => {
                              suspendUser(profile.id);
                              logAction(`ADMIN: Suspended user profile ID ${profile.id}`, "warning");
                              triggerConfetti();
                            }}
                            className="px-3 py-1.5 border border-red-200 hover:bg-red-50 text-red-500 rounded-sm text-[9px] font-semibold uppercase tracking-wider"
                          >
                            Suspend
                          </button>
                          <button
                            onClick={() => {
                              restoreUser(profile.id);
                              logAction(`ADMIN: Restored user profile ID ${profile.id}`, "success");
                              triggerConfetti();
                            }}
                            className="px-3 py-1.5 border border-[#DCE5EC] hover:bg-[#FAFAF8] rounded-sm text-[9px] font-semibold uppercase tracking-wider text-[#617A92]"
                          >
                            Restore
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: VERIFICATIONS Moderation Panel */}
          {activeTab === "moderation" && (
            <div className="space-y-8">
              <div className="border-b border-[#E9EEF2] pb-4">
                <h2 className="font-serif text-xl font-light text-[#1C1E21]">Aura Verification queue</h2>
                <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Review self-submitted identity selfies</p>
              </div>

              {verificationQueue.length === 0 ? (
                <div className="text-center py-20 bg-white border border-[#E9EEF2] rounded-sm shadow-sm">
                  <Check className="w-10 h-10 text-[#6B8A84] mx-auto mb-4" />
                  <h3 className="font-serif text-lg font-light mb-2">Queue Aligned</h3>
                  <p className="text-xs text-[#617A92] font-light max-w-sm mx-auto">
                    All photo audits have been verified and resolved by the board of directors.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {verificationQueue.map((profile) => (
                    <div key={profile.id} className="bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                      <div className="flex items-start justify-between mb-6">
                        <div className="flex items-center gap-3">
                          <img src={profile.images[0]} alt="Original" className="w-14 h-14 rounded-full object-cover border border-[#E9EEF2]" />
                          <div className="text-left">
                            <h4 className="font-serif text-lg font-light text-[#1C1E21]">{profile.name}</h4>
                            <p className="text-[9px] text-[#617A92] uppercase tracking-widest mt-0.5">{profile.profession}</p>
                          </div>
                        </div>
                        <span className="text-[9px] font-semibold text-amber-500 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full uppercase">Pending Check</span>
                      </div>

                      {/* Mock selfie submission image */}
                      <div className="aspect-[4/3] w-full rounded-sm overflow-hidden bg-slate-900 border border-[#E9EEF2] mb-6">
                        <img src={profile.images[0]} alt="Verification Selfie Check" className="w-full h-full object-cover grayscale" />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => {
                            approveVerification(profile.id);
                            triggerConfetti();
                          }}
                          className="py-3 bg-[#6B8A84] hover:bg-[#1C1E21] text-white text-xs font-semibold uppercase tracking-wider rounded-sm shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                        >
                          <Check className="w-4 h-4" /> Approve & Verify
                        </button>
                        <button
                          onClick={() => rejectVerification(profile.id)}
                          className="py-3 border border-red-200 hover:bg-red-50 text-red-500 text-xs font-semibold uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                        >
                          <X className="w-4 h-4" /> Decline Verification
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: REPORTS BOARD */}
          {activeTab === "reports" && (
            <div className="space-y-8">
              <div className="border-b border-[#E9EEF2] pb-4">
                <h2 className="font-serif text-xl font-light text-[#1C1E21]">Reports & Infractions Management</h2>
                <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Review flagged communication logs</p>
              </div>

              {reports.length === 0 ? (
                <div className="text-center py-20 bg-white border border-[#E9EEF2] rounded-sm shadow-sm">
                  <Check className="w-10 h-10 text-[#6B8A84] mx-auto mb-4" />
                  <h3 className="font-serif text-lg font-light mb-2">Clean Board</h3>
                  <p className="text-xs text-[#617A92] font-light max-w-sm mx-auto">
                    No active user reports or code violations recorded at this security node.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reports.map((rep) => (
                    <div 
                      key={rep.id} 
                      className="bg-white border border-[#E9EEF2] rounded-sm p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                    >
                      <div className="flex items-center gap-4 text-left">
                        <img src={rep.reportedUser.images[0]} alt="avatar" className="w-12 h-12 rounded-full object-cover" />
                        <div>
                          <h4 className="font-serif text-base font-light text-[#1C1E21] flex items-center gap-1.5">
                            Flagged profile: {rep.reportedUser.name}
                            <span className="text-[8px] text-[#617A92] font-mono">({rep.reportedUser.id})</span>
                          </h4>
                          <p className="text-xs text-[#617A92] mt-1">
                            <strong className="text-red-400">Violation:</strong> {rep.reason}
                          </p>
                          <span className="text-[8px] text-[#617A92]/60 uppercase tracking-widest block mt-2">Dispatched by: {rep.reportedBy} &bull; {rep.date}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => {
                            suspendUser(rep.reportedUser.id);
                            logAction(`ADMIN: Suspended user profile ID ${rep.reportedUser.id}`, "warning");
                            triggerConfetti();
                          }}
                          className="px-4 py-2 bg-[#1C1E21] hover:bg-red-600 text-white text-[10px] font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                        >
                          Suspend Account
                        </button>
                        <button
                          onClick={() => {
                            // Dismiss report mock action
                            logAction(`ADMIN: Report case ${rep.id} dismissed by moderator`, "info");
                            triggerConfetti();
                          }}
                          className="px-4 py-2 border border-[#DCE5EC] hover:bg-[#F5F5F3] text-[#617A92] text-[10px] font-semibold uppercase tracking-wider rounded-sm transition-colors cursor-pointer"
                        >
                          Dismiss Case
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: BI ANALYTICS (Charts & Executive Distributions) */}
          {activeTab === "analytics" && (
            <div className="space-y-10">
              <div className="border-b border-[#E9EEF2] pb-4">
                <h2 className="font-serif text-xl font-light text-[#1C1E21]">System Business Intelligence</h2>
                <p className="text-[10px] text-[#617A92] uppercase tracking-widest mt-1">Detailed revenue, membership and conversion distribution</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Revenue breakdown */}
                <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm">
                  <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-6">Revenue Growth (£ Monthly)</h3>
                  
                  <div className="w-full h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={registrationData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F5F5F3" />
                        <XAxis dataKey="name" stroke="#617A92" style={{ fontSize: "10px" }} />
                        <YAxis stroke="#617A92" style={{ fontSize: "10px" }} />
                        <Tooltip contentStyle={{ background: "#FAFAF8", border: "1px solid #DCE5EC" }} />
                        <Legend style={{ fontSize: "10px" }} />
                        <Bar dataKey="Subscriptions" fill="#6B8A84" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Membership distribution */}
                <div className="bg-white border border-[#E9EEF2] rounded-sm p-6 sm:p-8 shadow-sm flex flex-col justify-between">
                  <h3 className="font-serif text-lg font-light text-[#1C1E21] mb-6">Membership Tier Distribution</h3>
                  
                  <div className="w-full h-60 relative flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={distributionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {distributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ background: "#FAFAF8", border: "1px solid #DCE5EC" }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="flex justify-center gap-6 mt-4">
                    {distributionData.map((d, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                        <span className="text-[10px] tracking-wide text-[#617A92] font-semibold uppercase">{d.name} ({d.value}%)</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

    </div>
  );
}
