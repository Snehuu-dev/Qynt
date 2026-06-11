import React, { useState, useEffect } from "react";
import {
  Download,
  Smartphone,
  ShieldCheck,
  Cpu,
  History,
  Server,
  Globe,
  Terminal,
  ArrowRight,
  ChevronRight,
  CheckCircle2,
  Lock,
  Sparkles,
  Layers,
  HelpCircle,
  MessageSquare,
  Send,
  Bell
} from "lucide-react";
import { FEATURE_CARDS, API_BASE_URL, MOCK_USER_SNEHUU } from "../data";
import { submitReport, getNotifications } from "../firebase";
import { SystemNotification } from "../types";

interface HomeProps {
  setHash: (hash: string) => void;
  blockedFeatures?: string[];
}

export default function Home({ setHash, blockedFeatures = [] }: HomeProps) {
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const [downloadError, setDownloadError] = useState<string>("");

  // User report submission states
  const [reportUsername, setReportUsername] = useState("");
  const [reportType, setReportType] = useState<"bug" | "request" | "feedback">("request");
  const [reportMessage, setReportMessage] = useState("");
  const [reportSending, setReportSending] = useState(false);
  const [reportStatus, setReportStatus] = useState("");

  // Live admin announcements/notifications
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);
  const [notifsLoading, setNotifsLoading] = useState(false);

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    setNotifsLoading(true);
    try {
      const fetched = await getNotifications();
      // filter public alerts ('all') or you can filter local storage specific ones if needed
      setNotifications(fetched);
    } catch (err) {
      console.warn("Failed to load global bulletins:", err);
    } finally {
      setNotifsLoading(false);
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (blockedFeatures.includes("reports")) {
      setReportStatus("RESTRICTION ACTIVE: Reporting diagnostics or suggestions is restricted for this node profile.");
      return;
    }
    if (!reportMessage.trim()) {
      setReportStatus("ERROR: Please describe your bug report or system upgrade request.");
      return;
    }
    setReportSending(true);
    setReportStatus("");
    try {
      await submitReport({
        username: reportUsername.trim() || "GuestUser",
        type: reportType,
        message: reportMessage.trim(),
        createdAt: new Date().toISOString()
      });
      setReportStatus("SUCCESS: Diagnostic report logged successfully. Developers notified.");
      setReportMessage("");
      setReportUsername("");
    } catch (err) {
      setReportStatus(`ERROR: Log dispatch failed. ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setReportSending(false);
    }
  };

  // Swipe & Arrow Secret Sequence Engine
  const [gestureSequence, setGestureSequence] = useState<string[]>([]);
  const [showSecretModal, setShowSecretModal] = useState<boolean>(false);
  const [secretPassword, setSecretPassword] = useState<string>("");
  const [secretError, setSecretError] = useState<string>("");
  const [feedbackSuccess, setFeedbackSuccess] = useState<string>("");

  const TARGET_SEQUENCE = ["up", "down", "left", "right", "left", "right"];

  const registerGesture = (direction: string) => {
    setGestureSequence((prev) => {
      const next = [...prev, direction];
      
      // Verify prefix
      const matchesPrefix = next.every((val, idx) => val === TARGET_SEQUENCE[idx]);
      if (matchesPrefix) {
        if (next.length === TARGET_SEQUENCE.length) {
          // Success! Open secret gate
          setShowSecretModal(true);
          setSecretPassword("");
          setSecretError("");
          setFeedbackSuccess("");
          return [];
        }
        return next;
      } else {
        // Reset or restart if the single key is the start of sequence ('up')
        if (direction === "up") {
          return ["up"];
        }
        return [];
      }
    });
  };

  // Keyboard capture for ease of testing on non-touch layouts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid capturing when typing inside inputs or textareas
      if (document.activeElement?.tagName === "INPUT" || document.activeElement?.tagName === "TEXTAREA") {
        return;
      }
      if (e.key === "ArrowUp") registerGesture("up");
      else if (e.key === "ArrowDown") registerGesture("down");
      else if (e.key === "ArrowLeft") registerGesture("left");
      else if (e.key === "ArrowRight") registerGesture("right");
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Touch handlers to capture on webpage generally and the features box
  const [touchStartX, setTouchStartX] = useState<number>(0);
  const [touchStartY, setTouchStartY] = useState<number>(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.changedTouches && e.changedTouches[0]) {
      setTouchStartX(e.changedTouches[0].screenX);
      setTouchStartY(e.changedTouches[0].screenY);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!e.changedTouches || !e.changedTouches[0]) return;
    const diffX = e.changedTouches[0].screenX - touchStartX;
    const diffY = e.changedTouches[0].screenY - touchStartY;

    const threshold = 40; // minimal swipe pixels distance
    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (Math.abs(diffX) > threshold) {
        if (diffX > 0) registerGesture("right");
        else registerGesture("left");
      }
    } else {
      if (Math.abs(diffY) > threshold) {
        if (diffY > 0) registerGesture("down");
        else registerGesture("up");
      }
    }
  };

  const handleSecretSubmit = () => {
    if (secretPassword.trim() === "Snehuu@sr@fear#2012") {
      setSecretError("");
      setFeedbackSuccess("AUTHORIZATION ACCEPTED: Directing to secure port terminal console...");
      localStorage.setItem("qynt_admin_active", "true");
      setTimeout(() => {
        setShowSecretModal(false);
        setHash("#/admin");
      }, 1400);
    } else {
      setSecretError("INVALID SIGNATURE: Key rejected.");
    }
  };

  // Check API health on hook load
  useEffect(() => {
    fetch(`${API_BASE_URL}/health`)
      .then((res) => {
        if (res.ok) setApiOnline(true);
        else setApiOnline(false);
      })
      .catch(() => {
        setApiOnline(false);
      });
  }, []);

  const handleTriggerApkDownload = () => {
    if (blockedFeatures.includes("downloads")) {
      setDownloadError("RESTRICTION ACTIVE: Your node is restricted from downloading executable package binaries (APK). Please contact system administrators.");
      return;
    }
    // Generate an automatic client side installer payload stub to represent APK download
    const dummyApkContent = "QYNT_AI_CLIENT_STUB_ANDROID_APK_V204";
    const blob = new Blob([dummyApkContent], { type: "application/vnd.android.package-archive" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "qynt_ai.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative pt-24 pb-16 overflow-hidden min-h-screen">
      {/* Background Ornaments */}
      <div className="ambient-glow"></div>
      <div className="ambient-glow-purple"></div>
      <div className="ambient-glow-green"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 space-y-12">
        
        {/* Top Status & Brand Title */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center space-x-2 bg-brand/10 border border-brand/20 px-3 py-1 rounded-full text-brand text-xs font-mono">
            <Smartphone className="w-4 h-4" />
            <span>Android Native Build Stable</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-none">
            Get <span className="text-brand">Qynt AI</span> Client
          </h1>
          <p className="text-sm sm:text-base text-gray-400">
            Download the official Android package to compile files, trigger cloud container shells, and run deep reasoning models directly from your portable device.
          </p>
        </div>

        {/* APK Download & Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-4">
          
          {/* Left Block: The Main Download Card */}
          <div className="md:col-span-7 bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-[#2a2a2a] transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/[0.05] pb-4">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-brand font-bold">Stable Distribution</span>
                  <h3 className="text-xl font-bold text-white font-sans">Build v2.0.4 (Release)</h3>
                </div>
                <span className="text-xs bg-[#202020] text-gray-400 font-mono px-2.5 py-1 rounded-lg border border-[#2a2a2a]">
                  APK Installer
                </span>
              </div>

              {/* Package detailed specs */}
              <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                <div className="space-y-1">
                  <span className="text-gray-500 block text-[10px] uppercase">File Name</span>
                  <span className="text-gray-300">qynt_ai.apk</span>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-500 block text-[10px] uppercase">File Size</span>
                  <span className="text-brand font-bold">24.8 MB</span>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-500 block text-[10px] uppercase">Target OS</span>
                  <span className="text-gray-300">Android 10.0+</span>
                </div>
                <div className="space-y-1">
                  <span className="text-gray-500 block text-[10px] uppercase">Architecture</span>
                  <span className="text-gray-300">arm64-v8a / v7a</span>
                </div>
                <div className="col-span-2 space-y-1 pt-1 border-t border-white/[0.02]">
                  <span className="text-gray-500 block text-[10px] uppercase">MD5 Signature</span>
                  <span className="text-gray-400 text-[10px] break-all">f8a29ea9edbca089e1739c367253591f</span>
                </div>
              </div>

              {/* Verified badge */}
              <div className="flex items-center space-x-2.5 bg-black/30 border border-[#1a1a1a] p-3 rounded-xl">
                <ShieldCheck className="w-5 h-5 text-brand shrink-0" />
                <p className="text-[11px] text-gray-400 leading-normal">
                  Signed and secured program. Fully verified against malware or trace analytics.
                </p>
              </div>
            </div>

            <div className="pt-8">
              <button
                onClick={handleTriggerApkDownload}
                className="w-full flex items-center justify-center space-x-3 bg-brand hover:bg-brand-hover text-black font-extrabold text-sm py-4 rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg cursor-pointer group"
              >
                <Download className="w-5 h-5 group-hover:animate-bounce" />
                <span>Download APK Installer</span>
              </button>
              {downloadError && (
                <div className="mt-4 p-3.5 bg-red-950/20 border border-red-500/20 text-red-400 font-mono text-[10px] rounded-xl text-center leading-relaxed">
                  🚫 {downloadError}
                </div>
              )}
            </div>
          </div>

          {/* Right Block: Special Gestures Box */}
          <div 
            onTouchStart={handleTouchStart} 
            onTouchEnd={handleTouchEnd}
            className="md:col-span-5 bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 relative flex flex-col justify-between overflow-hidden hover:border-brand/35 transition-all shadow-xl group cursor-default select-none"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand/40 to-transparent"></div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-brand font-bold bg-brand/10 border border-brand/20 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Node Terminal Port
                  </span>
                  {apiOnline ? (
                    <span className="text-[9px] font-mono text-brand flex items-center space-x-1">
                      <span className="w-1.5 h-1.5 bg-brand rounded-full animate-ping"></span>
                      <span>Ready</span>
                    </span>
                  ) : (
                    <span className="text-[9px] font-mono text-orange-400">Offline state</span>
                  )}
                </div>
                <h3 className="text-white font-bold text-sm">🛡️ System Security Utilities</h3>
                <p className="text-gray-500 text-[11px] leading-snug">
                  Execute secure admin actions and unlock local node ports using specialized hardware verification sequences.
                </p>
              </div>

              {/* Utility grid */}
              <div className="grid grid-cols-2 gap-2 text-left">
                <div className="bg-black/40 border border-[#1a1a1a] p-3 rounded-xl space-y-1">
                  <span className="text-[10px] text-white font-bold block">✓ Local Sandbox</span>
                  <p className="text-[9px] text-gray-500 leading-snug font-mono">Isolated micro-scripts interpreter limit.</p>
                </div>
                <div className="bg-black/40 border border-[#1a1a1a] p-3 rounded-xl space-y-1">
                  <span className="text-[10px] text-white font-bold block">✓ Sync Tunnel</span>
                  <p className="text-[9px] text-gray-500 leading-snug font-mono">Workspace directory pairing via SSL.</p>
                </div>
                <div className="bg-black/40 border border-[#1a1a1a] p-3 rounded-xl space-y-1">
                  <span className="text-[10px] text-white font-bold block">✓ Silent Cache</span>
                  <p className="text-[9px] text-gray-500 leading-snug font-mono">Persistent offline token storage node.</p>
                </div>
                <div className="bg-black/40 border border-[#1a1a1a] p-3 rounded-xl space-y-1">
                  <span className="text-[10px] text-white font-bold block">✓ Telemetry Guard</span>
                  <p className="text-[9px] text-gray-500 leading-snug font-mono">Complete block of unrequested tracker calls.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.03] text-[9px] font-mono text-gray-500 flex justify-between items-center bg-black/10 -mx-6 -mb-6 p-4 rounded-b-2xl">
              <span>Terminal protocol: TLS v1.3</span>
              <span className="text-brand font-semibold">qyntai://u/...</span>
            </div>
          </div>
          
        </div>

        {/* ACTIVE COURIER & LIVE COMMUNCATORS SYSTEM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-10 border-t border-b border-white/[0.03] my-8">
          
          {/* Announcements & Bulletin Console */}
          <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center justify-between pb-3.5 border-b border-[#1f1f1f]">
              <div className="flex items-center space-x-2.5">
                <Bell className="w-4 h-4 text-brand animate-pulse" />
                <h3 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                  Live Operations Announcements
                </h3>
              </div>
              <button
                onClick={loadAnnouncements}
                disabled={notifsLoading}
                className="text-[9px] bg-black/50 hover:bg-black border border-[#1a1a1a] text-brand/90 px-2 py-0.5 rounded font-mono"
              >
                {notifsLoading ? "Syncing..." : "Sync"}
              </button>
            </div>

            {notifsLoading && notifications.length === 0 ? (
              <div className="py-12 text-center text-gray-600 font-mono text-[10px]">
                Connecting to secure bulletin database clusters...
              </div>
            ) : notifications.length === 0 ? (
              <div className="py-12 text-center text-gray-500 font-mono text-[11px] bg-black/20 rounded-2xl border border-[#1a1a1a]/60 px-4 leading-relaxed">
                📢 No custom broadcast bulletins have been dispatched by administrators yet. All system modules are currently functional.
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[320px] overflow-y-auto pr-1">
                {notifications.map((notif, i) => (
                  <div
                    key={notif.id || i}
                    className="p-4 bg-black/40 border border-[#1a1a1a] rounded-2xl space-y-2 hover:border-brand/20 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-brand font-bold font-mono tracking-tight">
                        {notif.title}
                      </span>
                      <span className="text-[8px] text-gray-600 font-mono">
                        {notif.createdAt ? new Date(notif.createdAt).toLocaleDateString() : ""}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      {notif.message}
                    </p>
                    {notif.targetType === "specific" && (
                      <div className="text-[8px] text-brand font-mono uppercase bg-brand/5 border border-brand/10 inline-block px-1.5 py-0.5 rounded">
                        Targeted Notification
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bug Diagnostics & Requests Console */}
          <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="pb-3.5 border-b border-[#1f1f1f]">
              <div className="flex items-center space-x-2.5">
                <MessageSquare className="w-4 h-4 text-brand" />
                <h3 className="text-xs font-bold font-mono text-white uppercase tracking-wider">
                  Report Diagnostic or Submit Suggestion
                </h3>
              </div>
            </div>

            <form onSubmit={handleReportSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[9px] text-gray-500 font-mono uppercase tracking-wider mb-1">
                    Your Handle Name
                  </label>
                  <input
                    type="text"
                    value={reportUsername}
                    onChange={(e) => setReportUsername(e.target.value)}
                    placeholder="e.g. Snehuu"
                    className="w-full bg-black/30 border border-[#1a1a1a] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-gray-500 font-mono uppercase tracking-wider mb-1">
                    Log Message Type
                  </label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value as any)}
                    className="w-full bg-black/30 border border-[#1a1a1a] rounded-xl px-3 py-2 text-xs text-brand focus:outline-none focus:border-brand font-mono cursor-pointer"
                  >
                    <option value="request">🔧 System Request</option>
                    <option value="bug">🐛 Bug Diagnostic</option>
                    <option value="feedback">🌟 General Idea</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] text-gray-500 font-mono uppercase tracking-wider mb-1">
                  Diagnostics / Custom Request Details
                </label>
                <textarea
                  value={reportMessage}
                  onChange={(e) => setReportMessage(e.target.value)}
                  placeholder="Enter details on what upgrade you request or bugs you discovered..."
                  rows={3}
                  className="w-full bg-black/30 border border-[#1a1a1a] rounded-xl px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand font-sans leading-relaxed"
                  required
                />
              </div>

              {reportStatus && (
                <div className={`p-3 border rounded-xl text-[9px] font-mono leading-tight ${
                  reportStatus.startsWith("SUCCESS")
                    ? "bg-brand/5 border-brand/20 text-brand"
                    : "bg-red-950/25 border-red-500/20 text-red-400"
                }`}>
                  {reportStatus}
                </div>
              )}

              <button
                type="submit"
                disabled={reportSending}
                className="w-full bg-brand hover:bg-brand-hover text-black py-2.5 rounded-xl text-xs font-bold font-mono transition-colors flex items-center justify-center space-x-1.5 disabled:opacity-50 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{reportSending ? "Dispatching..." : "Transmit to Admins"}</span>
              </button>
            </form>
          </div>

        </div>

        {/* Spotlight Showcase - Minimal Profile Info */}
        <div className="py-8 border-t border-[#1a1a1a] flex flex-col items-center">
          <div className="text-center max-w-sm mx-auto mb-6">
            <h3 className="text-lg font-bold text-white">Representative Node Profile</h3>
            <p className="text-gray-500 text-xs">Verify dynamic files and chats loaded under verified profiles.</p>
          </div>
          
          <div className="w-full max-w-md bg-[#141414] border border-[#1a1a1a] rounded-2xl p-5 relative overflow-hidden group hover:border-[#222] transition-colors shadow-lg">
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center space-x-3.5 mb-4">
              <img
                src={MOCK_USER_SNEHUU.avatarUrl}
                alt={MOCK_USER_SNEHUU.username}
                className="w-12 h-12 rounded-full border border-brand/35 bg-zinc-900 group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-white text-sm font-bold flex items-center space-x-1.5">
                  <span>{MOCK_USER_SNEHUU.displayName}</span>
                  <span className="text-[9px] font-mono bg-brand/10 text-brand py-0.5 px-2 rounded-full border border-brand/20">Verified</span>
                </h4>
                <p className="text-gray-500 text-[11px] font-mono hover:text-brand transition-colors cursor-pointer" onClick={() => setHash("#/u/QyntDev")}>
                  @{MOCK_USER_SNEHUU.username}
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed mb-4">
              {MOCK_USER_SNEHUU.bio}
            </p>

            <div className="flex justify-between items-center text-[11px] font-mono pt-3 border-t border-white/[0.02]">
              <span className="text-gray-500">Member since {MOCK_USER_SNEHUU.joinedDate}</span>
              <button
                onClick={() => setHash("#/u/QyntDev")}
                className="flex items-center space-x-1 text-brand hover:text-brand-hover font-semibold transition-colors"
                id="view-spotlight-profile"
              >
                <span>View profile assets</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Step-by-Step Installation instructions */}
        <div className="py-8 border-t border-[#1a1a1a]">
          <div className="text-center mb-8 max-w-sm mx-auto">
            <h2 className="text-lg font-bold text-white uppercase tracking-tight font-mono">Sideloading Guard</h2>
            <p className="text-gray-500 text-xs mt-1">Easy guide to authorizing external APK files in secure Android systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#141414] border border-[#1a1a1a] rounded-2xl p-5 space-y-3">
              <span className="text-lg font-black font-mono text-brand/20 block border-b border-white/[0.03] pb-1">01</span>
              <h4 className="text-white text-xs font-bold font-mono">Transfer & Open Pak</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Save the downloaded filename of <span className="text-white font-semibold">qynt_ai.apk</span> onto your Android package manager directories.</p>
            </div>
            <div className="bg-[#141414] border border-[#1a1a1a] rounded-2xl p-5 space-y-3">
              <span className="text-lg font-black font-mono text-brand/20 block border-b border-white/[0.03] pb-1">02</span>
              <h4 className="text-white text-xs font-bold font-mono">Permit Unknown Sources</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Head to Android security settings and toggle authorizing permissions from "trusted installer source components" on your browser application.</p>
            </div>
            <div className="bg-[#141414] border border-[#1a1a1a] rounded-2xl p-5 space-y-3">
              <span className="text-lg font-black font-mono text-brand/20 block border-b border-white/[0.03] pb-1">03</span>
              <h4 className="text-white text-xs font-bold font-mono">Sync Workspace</h4>
              <p className="text-gray-400 text-xs leading-relaxed">Open Qynt AI on your custom device, pair active token keys, and compile sandbox operations locally offline!</p>
            </div>
          </div>
        </div>

      </div>

      {showSecretModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md animate-in fade-in duration-300 px-4">
          <div className="bg-[#141414] border border-brand/30 rounded-3xl p-8 max-w-md w-full relative space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-brand/10 border border-brand/20 rounded-xl flex items-center justify-center mx-auto text-brand">
                <Terminal className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-lg font-bold text-white font-sans">Sequence Authorization Unlocked</h2>
              <p className="text-gray-500 text-xs font-mono">Input secure root credential access</p>
            </div>

            {blockedFeatures.includes("terminal") ? (
              <div className="space-y-4 text-center">
                <div className="p-4 bg-red-950/20 border border-red-500/20 text-red-400 font-mono text-[10px] rounded-xl leading-relaxed text-left">
                  🚫 ACCESS PORT SUSPENDED: Secure terminal sequence trigger is restricted for this node profile. Please contact administrators.
                </div>
                <button
                  onClick={() => setShowSecretModal(false)}
                  className="w-full bg-white/5 hover:bg-white/10 text-gray-400 border border-[#1a1a1a] py-3 rounded-xl text-xs font-mono transition-colors"
                >
                  Close Terminal Port
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-1.5">Administrative Password</label>
                  <input
                    type="password"
                    value={secretPassword}
                    onChange={(e) => setSecretPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSecretSubmit();
                    }}
                    className="w-full bg-black/40 border border-[#1a1a1a] rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand font-mono"
                    placeholder="Type secret password..."
                    autoFocus
                  />
                </div>

                {secretError && (
                  <p className="text-[10px] font-mono text-red-400 mt-1">{secretError}</p>
                )}

                {feedbackSuccess && (
                  <p className="text-[10px] font-mono text-brand mt-1">{feedbackSuccess}</p>
                )}

                <div className="flex space-x-3.5 pt-2">
                  <button
                    onClick={() => setShowSecretModal(false)}
                    className="flex-1 bg-white/5 hover:bg-white/10 text-gray-400 border border-[#1a1a1a] py-3 rounded-xl text-xs font-mono transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSecretSubmit}
                    className="flex-1 bg-brand hover:bg-brand-hover text-black py-3 rounded-xl text-xs font-extrabold font-mono transition-all duration-200"
                  >
                    Authorize Console
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
