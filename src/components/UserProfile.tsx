import React, { useState, useEffect } from "react";
import {
  User,
  Calendar,
  Folder,
  MessageSquare,
  Play,
  ArrowLeft,
  Download,
  Search,
  FileCode,
  Lock,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  AlertCircle
} from "lucide-react";
import { UserProfile, SavedFile } from "../types";
import { API_BASE_URL, MOCK_USER_SNEHUU } from "../data";
import { getUserProfileByUsername } from "../firebase";

interface UserProfileProps {
  usernameParam: string;
  setHash: (hash: string) => void;
  blockedFeatures?: string[];
}

export default function UserProfileView({ usernameParam, setHash, blockedFeatures = [] }: UserProfileProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [searchUsername, setSearchUsername] = useState<string>("");
  const [redirectingToApp, setRedirectingToApp] = useState<boolean>(false);
  
  // File expansion state
  const [expandedFileIdx, setExpandedFileIdx] = useState<number | null>(null);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  // Check if visitor has verified APK installation
  const [apkInstalled, setApkInstalled] = useState<boolean>(() => {
    return localStorage.getItem("qynt_apk_verified") === "true";
  });

  // Redirection Deep-Link Protocol
  useEffect(() => {
    if (usernameParam) {
      setRedirectingToApp(true);
      const appSchemeUrl = `qyntai://u/${usernameParam}`;
      
      // Try to launch deep link
      try {
        window.location.href = appSchemeUrl;
      } catch (e) {
        console.log("App link failed to trigger:", e);
      }

      const timer = setTimeout(() => {
        setRedirectingToApp(false);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [usernameParam]);

  useEffect(() => {
    fetchProfileData();
  }, [usernameParam]);

  const fetchProfileData = async () => {
    setLoading(true);
    setErrorStatus(null);
    setProfile(null);

    try {
      // 1. Fetch from Firestore (Datastore)
      const firestoreProfile = await getUserProfileByUsername(usernameParam);
      if (firestoreProfile) {
        setProfile(firestoreProfile);
        setErrorStatus(null);
      } else {
        // Fallback for demo or Snehuu default mockup
        if (usernameParam.toLowerCase() === "snehuu") {
          setProfile(MOCK_USER_SNEHUU);
          setErrorStatus(null);
        } else {
          setErrorStatus(404);
        }
      }
    } catch (err) {
      console.warn("Connection to cloud profile check failed/blocked:", err);
      if (usernameParam.toLowerCase() === "snehuu") {
        setProfile(MOCK_USER_SNEHUU);
      } else {
        setErrorStatus(500); // Connection error UI
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchUsername.trim()) return;
    setHash(`#/u/${searchUsername.trim()}`);
    setSearchUsername("");
  };

  const copyCodeToClipboard = (content: string, idx: number) => {
    navigator.clipboard.writeText(content);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const navigateTo = (hash: string) => {
    setHash(hash);
    window.location.hash = hash;
  };

  return (
    <div className="relative pt-24 pb-16 min-h-screen">
      {/* Background Ambience */}
      <div className="ambient-glow"></div>
      <div className="ambient-glow-purple"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Top bar search and navigate back */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-[#1c1c1c]">
          <button
            onClick={() => navigateTo("#/")}
            className="flex items-center space-x-2 text-gray-400 hover:text-white text-xs font-mono transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-brand" />
            <span>Back to Portal Home</span>
          </button>

          {/* Quick Profile Lookup Form */}
          <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-auto">
            <input
              type="text"
              value={searchUsername}
              onChange={(e) => setSearchUsername(e.target.value)}
              placeholder="Lookup @username..."
              className="w-full sm:w-56 bg-[#141414] border border-[#1a1a1a] rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand/40 font-mono pr-8"
            />
            <button type="submit" className="absolute right-2 top-2 text-gray-400 hover:text-brand">
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* Dynamic App Redirect Banner / Deep-linking Notice */}
        {redirectingToApp && (
          <div className="mb-6 bg-brand/10 border border-brand/20 rounded-2xl p-4 flex items-center justify-between animate-in slide-in-from-top-2 duration-300">
            <div className="flex items-center space-x-3">
              <div className="w-2.5 h-2.5 bg-brand rounded-full animate-ping"></div>
              <p className="text-xs text-brand font-mono font-medium">
                🔄 Launching Qynt AI Device App for @{usernameParam}...
              </p>
            </div>
            <span className="text-[10px] text-gray-500 font-mono hidden sm:inline">Protocol: qyntai://u/{usernameParam}</span>
          </div>
        )}

        {/* LOADING STATE */}
        {loading && (
          <div className="text-center py-20 space-y-4">
            <div className="w-10 h-10 border-2 border-brand border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-gray-400 font-mono text-xs">Querying Qynt cloud profile nodes for @{usernameParam}...</p>
          </div>
        )}

        {/* NOT FOUND STATE */}
        {!loading && (!profile || errorStatus === 404) && (
          <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-8 sm:p-12 text-center space-y-6 max-w-xl mx-auto shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-orange-600/10 border border-orange-500/30 flex items-center justify-center mx-auto text-orange-400">
              <Lock className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-white tracking-tight">Join Qynt AI</h1>
              <p className="text-orange-400 font-mono text-xs">This user has not created a profile yet</p>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed">
              To setup your custom @{usernameParam} identity, sync workspaces, and publish cloud code portfolios, register in the Qynt AI system client database on your device.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => navigateTo("#/download")}
                className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-brand hover:bg-brand-hover text-black px-6 py-3 rounded-xl text-xs font-bold font-mono transition-transform duration-200 transform hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4" />
                <span>Download Qynt Client (APK)</span>
              </button>
              <button
                onClick={() => navigateTo("#/")}
                className="w-full sm:w-auto py-3 px-6 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 border border-[#1a1a1a] text-xs font-mono"
              >
                See Examples
              </button>
            </div>
          </div>
        )}

        {/* USER FOUND STATE */}
        {!loading && profile && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Header profile info badge */}
            <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-48 h-48 bg-brand/10 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                <div className="flex flex-col sm:flex-row items-center text-center sm:text-left space-y-4 sm:space-y-0 sm:space-x-6">
                  <div className="relative">
                    <img
                      src={profile.avatarUrl}
                      alt={profile.displayName}
                      className="w-24 h-24 rounded-2xl border border-brand/50 bg-[#161616] p-2"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-black border border-brand/40 text-brand rounded-full flex items-center justify-center text-[10px] font-bold">✓</span>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-extrabold text-white">{profile.displayName}</h2>
                    <p className="text-brand font-mono text-xs">@{profile.username}</p>
                    <p className="text-gray-400 text-xs font-sans max-w-md pt-2 leading-relaxed">
                      {profile.bio}
                    </p>
                  </div>
                </div>

                {apkInstalled && (
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
                    <span className="flex items-center space-x-1 font-mono text-[11px] text-gray-500 bg-black/35 border border-[#1a1a1a] px-3 py-1.5 rounded-xl">
                      <Calendar className="w-3.5 h-3.5 text-brand" />
                      <span>Joined {profile.joinedDate}</span>
                    </span>
                  </div>
                )}
              </div>

              {/* Stats card sub row (Shown only to users with APK installed) */}
              {apkInstalled && (
                <div className="grid grid-cols-3 gap-3 border-t border-[#1d1d1d] pt-6 mt-6 animate-in fade-in duration-300">
                  <div className="text-center rounded-2xl bg-black/20 py-3 border border-[#1a1a1a]">
                    <span className="block text-white text-lg sm:text-2xl font-black font-mono">{profile.stats.totalFilesSaved}</span>
                    <div className="flex items-center justify-center space-x-1.5 text-gray-500 text-[10px] uppercase font-mono tracking-wider">
                      <Folder className="w-3 h-3 text-brand" />
                      <span>Saved Files</span>
                    </div>
                  </div>
                  <div className="text-center rounded-2xl bg-black/20 py-3 border border-[#1a1a1a]">
                    <span className="block text-white text-lg sm:text-2xl font-black font-mono">{profile.stats.totalChats}</span>
                    <div className="flex items-center justify-center space-x-1.5 text-gray-500 text-[10px] uppercase font-mono tracking-wider">
                      <MessageSquare className="w-3 h-3 text-brand" />
                      <span>Chats</span>
                    </div>
                  </div>
                  <div className="text-center rounded-2xl bg-black/20 py-3 border border-[#1a1a1a]">
                    <span className="block text-white text-lg sm:text-2xl font-black font-mono">{profile.stats.totalExecutions || 0}</span>
                    <div className="flex items-center justify-center space-x-1.5 text-gray-500 text-[10px] uppercase font-mono tracking-wider">
                      <Play className="w-3 h-3 text-brand" />
                      <span>SANDBOX Runs</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Files Section */}
            {blockedFeatures.includes("files") ? (
              <div className="bg-[#141414] border border-red-500/20 p-6 sm:p-8 rounded-3xl text-center space-y-4 shadow-xl animate-in fade-in duration-300">
                <div className="flex items-center justify-center space-x-2 text-red-500 font-mono text-[10px] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                  <span>Workspace Sync Restrict</span>
                </div>
                <h4 className="text-white font-bold text-sm tracking-tight">📁 Workspace Portfolio Suspended</h4>
                <p className="text-gray-400 text-xs leading-relaxed max-w-sm mx-auto">
                  Wait! Workspace file directory sync and viewing features are restricted for your current node profile.
                </p>
              </div>
            ) : apkInstalled ? (
              <div>
                <div className="flex items-center justify-between mb-4 px-2">
                  <h3 className="text-sm font-bold font-mono uppercase tracking-wider text-gray-400 flex items-center space-x-2">
                    <Folder className="w-4 h-4 text-brand" />
                    <span>Recent Saved Files ({profile.recentFiles.length})</span>
                  </h3>
                </div>

                {profile.recentFiles.length === 0 ? (
                  <div className="bg-[#141414]/80 border border-[#1a1a1a] rounded-2xl p-8 text-center text-gray-500 text-xs font-mono">
                    No files have been posted to this public directory tree. Code is currently kept localized to container endpoints.
                  </div>
                ) : (
                  <div className="space-y-3">
                    {profile.recentFiles.map((file, i) => (
                      <div
                        key={i}
                        className="bg-[#141414] border border-[#1a1a1a] rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand/40"
                      >
                        {/* Accordian Title block */}
                        <div
                          onClick={() => setExpandedFileIdx(expandedFileIdx === i ? null : i)}
                          className="p-4 flex items-center justify-between cursor-pointer group"
                        >
                          <div className="flex items-center space-x-3.5">
                            <div className="w-8 h-8 rounded-lg bg-brand/10 border border-brand/20 flex items-center justify-center text-brand">
                              <FileCode className="w-4.5 h-4.5" />
                            </div>
                            <div>
                              <span className="block text-white text-xs font-bold font-mono group-hover:text-brand transition-colors">{file.name}</span>
                              <span className="text-[10px] text-gray-500 font-mono uppercase">{file.path}</span>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            <span className="text-[10px] text-gray-500 font-mono font-medium">{file.size}</span>
                            <span className="hidden sm:inline text-[10px] text-gray-500 font-mono bg-[#0c0c0c] px-2 py-0.5 rounded border border-[#1a1a1a] uppercase tracking-wider">
                              {file.language}
                            </span>
                            <span className="text-gray-400">
                              {expandedFileIdx === i ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </span>
                          </div>
                        </div>

                        {/* Accordian Content Block */}
                        {expandedFileIdx === i && (
                          <div className="border-t border-[#1a1a1a] bg-[#0c0c0c] animate-in slide-in-from-top-1 duration-200">
                            {/* File control triggers */}
                            <div className="px-4 py-2 bg-[#0c0c0c] border-b border-[#1a1a1a] flex items-center justify-between text-[11px] font-mono">
                              <span className="text-gray-500">Language syntax mode: {file.language} (compiled {file.createdAt})</span>
                              <button
                                onClick={() => copyCodeToClipboard(file.content, i)}
                                className="text-brand hover:text-brand-hover flex items-center space-x-1"
                              >
                                {copiedIdx === i ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                                <span>{copiedIdx === i ? "Copied" : "Copy Source"}</span>
                              </button>
                            </div>
                            <pre className="p-4 text-xs text-emerald-400 font-mono overflow-auto max-h-96 whitespace-pre leading-relaxed select-text">
                              {file.content}
                            </pre>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-[#141414]/90 border border-[#1a1a1a] p-6 sm:p-8 rounded-3xl text-center space-y-4 shadow-xl animate-in fade-in duration-300">
                <div className="flex items-center justify-center space-x-2 text-brand font-mono text-[10px] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-brand rounded-full animate-ping"></span>
                  <span>Guest Web Viewer Mode</span>
                </div>
                <h4 className="text-white font-bold text-sm tracking-tight">📁 Sandbox Folder Access Offloaded</h4>
                <p className="text-gray-400 text-xs leading-relaxed max-w-sm mx-auto">
                  Files, terminal compilation parameters, and system executions are secure. Install the official Qynt AI APK on your hardware to link and unlock portfolio directories.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      localStorage.setItem("qynt_apk_verified", "true");
                      setApkInstalled(true);
                    }}
                    className="text-[10px] font-bold font-mono text-brand border border-brand/30 hover:border-brand bg-brand/5 hover:bg-brand/10 transition-colors px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    🔓 Bypass (I have installed references)
                  </button>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ALWAYS SHOW: DOWNLOAD BANNER */}
        <div className="mt-16 bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 sm:p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-40 h-40 bg-brand/5 rounded-full blur-2xl pointer-events-none"></div>
          <div className="space-y-1.5 max-w-xl relative z-10">
            <h3 className="text-sm font-bold font-mono text-white uppercase tracking-wider text-gray-200">🚨 Download Qynt AI</h3>
            <p className="text-gray-400 text-xs leading-relaxed">
              Create your own secure sandboxed file manager and run Kimi K2 Thinking operations directly on your mobile device. Sync directories wirelessly in real-time.
            </p>
          </div>
          <button
            onClick={() => navigateTo("#/download")}
            className="w-full sm:w-auto whitespace-nowrap bg-brand hover:bg-brand-hover text-black text-xs font-bold font-mono px-5 py-3 rounded-xl transition-all duration-200 flex items-center justify-center space-x-1.5 shadow-lg shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Qynt APK</span>
          </button>
        </div>

      </div>
    </div>
  );
}
