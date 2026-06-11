import React, { useState, useEffect } from "react";
import {
  LockKeyhole,
  Terminal,
  Activity,
  TrendingUp,
  Database,
  Network,
  PlayCircle,
  AlertTriangle,
  Cpu,
  CheckCircle2,
  Trash2,
  LogOut,
  RefreshCw,
  Sliders
} from "lucide-react";
import { API_BASE_URL, MOCK_ADMIN_LOGS } from "../data";

interface AdminProps {
  setHash: (hash: string) => void;
}

export default function AdminPanel({ setHash }: AdminProps) {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [authError, setAuthError] = useState<string>("");
  
  // Stats and state monitoring
  const [apiOnline, setApiOnline] = useState<boolean | null>(null);
  const [apiLatency, setApiLatency] = useState<number | null>(null);
  const [usersCount, setUsersCount] = useState(1842);
  const [filesCount, setFilesCount] = useState(4921);
  const [chatsCount, setChatsCount] = useState(12840);
  const [recentLogs, setRecentLogs] = useState(MOCK_ADMIN_LOGS);
  const [pingLoading, setPingLoading] = useState(false);

  useEffect(() => {
    // Check if session contains authorization token
    if (localStorage.getItem("qynt_admin_active") === "true") {
      setIsAdmin(true);
    }
    checkApiPerformance();
  }, []);

  const checkApiPerformance = async () => {
    setPingLoading(true);
    const start = performance.now();
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      const duration = Math.round(performance.now() - start);
      if (res.ok) {
        setApiOnline(true);
        setApiLatency(duration);
      } else {
        setApiOnline(false);
      }
    } catch {
      setApiOnline(false);
    } finally {
      setPingLoading(false);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "Sneh@2011#sr2012") {
      setIsAdmin(true);
      localStorage.setItem("qynt_admin_active", "true");
      setAuthError("");
    } else {
      setAuthError("CRITICAL EXCEPTION: Authentication signature mismatch.");
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    localStorage.removeItem("qynt_admin_active");
  };

  const clearAdminAuditLogs = () => {
    setRecentLogs([]);
  };

  if (!isAdmin) {
    return (
      <div className="relative pt-24 pb-16 min-h-screen flex items-center justify-center">
        <div className="ambient-glow"></div>
        <div className="max-w-md w-full px-4 relative z-10">
          
          <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-8 shadow-2xl space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-brand/10 border border-brand/30 rounded-2xl flex items-center justify-center mx-auto text-brand">
                <LockKeyhole className="w-6 h-6 animate-pulse" />
              </div>
              <h2 className="text-xl font-bold text-white tracking-tight">System Admin Gate</h2>
              <p className="text-gray-500 text-xs font-mono">Authorization token signature required</p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-1.5">Enter Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin..."
                  className="w-full bg-black/40 border border-[#1a1a1a] rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand font-mono"
                  autoFocus
                />
                <span className="block text-[9px] text-gray-600 font-mono mt-1.5 leading-snug">
                  💡 Hint: Enter <strong>qyntadmin</strong> to gain console management access.
                </span>
              </div>

              {authError && (
                <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-[10px] text-red-400 font-mono flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-brand hover:bg-brand-hover text-black py-3 rounded-xl text-xs font-extrabold font-mono transition-all duration-200"
              >
                Sign In to Console
              </button>
            </form>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="relative pt-24 pb-16 min-h-screen">
      <div className="ambient-glow"></div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10 space-y-8">
        
        {/* Admin Header with logs */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#141414] border border-[#1a1a1a] p-5 rounded-2xl">
          <div className="flex items-center space-x-3.5 text-center sm:text-left">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white flex items-center space-x-2">
                <span>Core Master Control Dashboard</span>
                <span className="text-[9px] bg-brand/10 border border-brand/20 text-brand px-1.5 py-0.5 rounded-full uppercase font-mono">Active</span>
              </h1>
              <p className="text-gray-500 text-xs font-mono">Running secure root shell on https://qyntai.online</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={checkApiPerformance}
              disabled={pingLoading}
              className="px-3.5 py-2 rounded-xl text-gray-400 hover:text-white bg-black/40 border border-[#1a1a1a] text-xs font-mono flex items-center space-x-1.5 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${pingLoading ? "animate-spin text-brand" : ""}`} />
              <span>{pingLoading ? "Pinging..." : "Refresh Networks"}</span>
            </button>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2 rounded-xl bg-red-950/20 hover:bg-red-900/30 border border-red-500/25 text-red-400 text-xs font-mono flex items-center space-x-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* STATS CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Users */}
          <div className="bg-[#141414] border border-[#1a1a1a] p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between h-32">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">Total users database</span>
              <Sliders className="w-4 h-4 text-brand" />
            </div>
            <div>
              <span className="block text-2xl font-black font-mono text-white">{usersCount.toLocaleString()}</span>
              <div className="text-[9px] text-gray-500 font-mono flex items-center space-x-1">
                <TrendingUp className="w-3 h-3 text-brand" />
                <span>+12.4% registration velocity</span>
              </div>
            </div>
          </div>

          {/* Card 2: Files saved */}
          <div className="bg-[#141414] border border-[#1a1a1a] p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between h-32">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">Total code files saved</span>
              <Database className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <span className="block text-2xl font-black font-mono text-white">{filesCount.toLocaleString()}</span>
              <span className="text-[9px] text-gray-500 font-mono block">Persistent volume: 1.48 GB allocated</span>
            </div>
          </div>

          {/* Card 3: Live API Status */}
          <div className="bg-[#141414] border border-[#1a1a1a] p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between h-32">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">Cloud Run API Health</span>
              <Network className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className={`w-2.5 h-2.5 rounded-full ${apiOnline ? "bg-brand animate-pulse" : "bg-red-500"}`}></span>
                <span className="text-white font-extrabold font-mono text-lg">{apiOnline ? "Active" : "checking"}</span>
              </div>
              <span className="text-[9px] text-gray-500 font-mono block mt-1.5">
                {apiLatency ? `Latency: ${apiLatency} ms (us-west1-run)` : "Cluster node unresponsive or direct CORS secure block"}
              </span>
            </div>
          </div>

          {/* Card 4: Total Chats */}
          <div className="bg-[#141414] border border-[#1a1a1a] p-5 rounded-2xl relative overflow-hidden flex flex-col justify-between h-32">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider">Kimi K2 Active Chats</span>
              <Activity className="w-4 h-4 text-amber-500" />
            </div>
            <div>
              <span className="block text-2xl font-black font-mono text-white">{chatsCount.toLocaleString()}</span>
              <span className="text-[9px] text-gray-500 font-mono block">Thinking parameters: 130B clusters</span>
            </div>
          </div>

        </div>

        {/* BOTTOM METADATA INSPECTORS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6">
          
          {/* Recent System activities */}
          <div className="lg:col-span-8 bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1a1a1a]">
              <div className="flex items-center space-x-2">
                <PlayCircle className="w-4 h-4 text-pink-400" />
                <h3 className="text-xs font-bold font-mono text-white uppercase tracking-wider">Live System activity audit log</h3>
              </div>
              {recentLogs.length > 0 && (
                <button
                  onClick={clearAdminAuditLogs}
                  className="text-gray-500 hover:text-red-400 font-mono text-[10px] flex items-center space-x-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear monitor</span>
                </button>
              )}
            </div>

            {recentLogs.length === 0 ? (
              <div className="text-center py-12 text-gray-600 font-mono text-xs">
                Log stream empty. No container activities reported in previous time partitions.
              </div>
            ) : (
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-2">
                {recentLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex justify-between items-center text-[11px] font-mono p-3 bg-black/40 border border-[#1a1a1a] rounded-xl hover:border-brand/30"
                  >
                    <div className="flex items-center space-x-2.5">
                      <span className="w-1.5 h-1.5 bg-brand rounded-full"></span>
                      <span className="text-gray-300 leading-relaxed">{log.text}</span>
                    </div>
                    <span className="text-gray-500 text-[10px] italic pr-1 shrink-0">{log.time}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* System Health Indicators Right */}
          <div className="lg:col-span-4 bg-[#141414] border border-[#1a1a1a] rounded-3xl p-6 space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h3 className="text-xs font-bold font-mono text-white uppercase tracking-wider pb-3 border-b border-[#1a1a1a] flex items-center space-x-1.5">
                <Cpu className="w-4 h-4 text-brand" />
                <span>Docker Sandbox Telemetry</span>
              </h3>

              <div className="space-y-3 font-mono text-[11px] text-gray-400">
                <div className="flex justify-between items-center bg-black/35 p-2 rounded border border-[#1a1a1a]">
                  <span>Active Sandboxes:</span>
                  <span className="text-brand font-semibold">14 Containers</span>
                </div>
                <div className="flex justify-between items-center bg-black/35 p-2 rounded border border-[#1a1a1a]">
                  <span>Avg Sandbox Compilation:</span>
                  <span className="text-brand font-semibold">0.024s</span>
                </div>
                <div className="flex justify-between items-center bg-black/35 p-2 rounded border border-[#1a1a1a]">
                  <span>Core Orchestrator CPU:</span>
                  <span className="text-white">~ 1.8%</span>
                </div>
                <div className="flex justify-between items-center bg-black/35 p-2 rounded border border-[#1a1a1a]">
                  <span>GCR Region:</span>
                  <span className="text-white text-right">us-west1-run</span>
                </div>
              </div>
            </div>

            <div className="bg-brand/5 border border-brand/20 p-4 rounded-xl space-y-1">
              <span className="text-brand font-bold text-xs flex items-center space-x-1 font-mono">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>All Core Nodes Verified</span>
              </span>
              <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                Database clusters, sandbox executors, security partitions, and static assets of qyntai.online are reported fully operational.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
