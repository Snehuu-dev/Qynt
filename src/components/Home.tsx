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
  Play,
  Heart,
  FileCode2,
  LockKeyhole,
  User,
  TerminalSquare,
  Code,
  Zap,
  Radio,
  Share2,
  Bell,
  Check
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

  // Screenshot dynamic slides
  const [activeScreenshot, setActiveScreenshot] = useState<number>(0);

  // Interactive Phone Screen Chat Gate
  const [showSecretModal, setShowSecretModal] = useState<boolean>(false);
  const [secretPassword, setSecretPassword] = useState<string>("");
  const [secretError, setSecretError] = useState<string>("");
  const [feedbackSuccess, setFeedbackSuccess] = useState<string>("");
  const [phoneChatText, setPhoneChatText] = useState<string>("");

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

  // Screenshots data for mockup showcase
  const SCREENSHOTS_DATA = [
    {
      title: "Deep Reasoning Coding Conversations",
      subtitle: "Multi-turn chats powered by real-time reasoning loops. Instantly draft components, plan database schemas, and debug complex microservices directly in-chat.",
      gradient: "from-_slate-900 to-indigo-950"
    },
    {
      title: "Integrated Developer Messaging Channels",
      subtitle: "Connect with the community! Meet verified developer nodes, share folders, DM peers, and text code blocks in a secure isolated messaging paradigm.",
      gradient: "from-slate-950 to-blue-950"
    },
    {
      title: "Isloated Cloud Terminal & Compiles",
      subtitle: "Compile code and execute Python, Go, and JS. Secure sandbox telemetry allows you to test scripts without compromising local device security.",
      gradient: "from-purple-950 to-pink-950"
    }
  ];

  return (
    <div 
      className="bg-[#020208] text-gray-300 font-sans min-h-screen relative overflow-hidden select-text"
      id="appland-container"
    >
      {/* GLOWING AMBIENT BACKGROUND OBJECTS */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-600/10 -left-48 -top-24 blur-[120px] pointer-events-none z-0 animate-pulse"></div>
      <div className="absolute w-[400px] h-[400px] rounded-full bg-cyan-500/10 left-[40%] top-20 blur-[130px] pointer-events-none z-0"></div>
      <div className="absolute w-[500px] h-[500px] rounded-full bg-purple-600/5 right-[5%] -top-40 blur-[140px] pointer-events-none z-0"></div>
      <div className="absolute w-[600px] h-[600px] rounded-full bg-indigo-500/5 -right-96 top-[30%] blur-[160px] pointer-events-none z-0"></div>
      <div className="absolute w-[350px] h-[350px] rounded-full bg-pink-500/5 left-10 bottom-32 blur-[100px] pointer-events-none z-0"></div>
      
      {/* Floating Glowing Sparkle Objects */}
      <div className="absolute top-[20%] left-[15%] w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_12px_#22d3ee] animate-ping opacity-75"></div>
      <div className="absolute top-[12%] right-[25%] w-2 h-2 bg-blue-400 rounded-full shadow-[0_0_15px_#3b82f6] animate-pulse"></div>
      <div className="absolute top-[45%] left-[8%] w-1 h-1 bg-purple-400 rounded-full shadow-[0_0_10px_#a855f7]"></div>
      <div className="absolute bottom-[25%] right-[12%] w-1.5 h-1.5 bg-blue-500 rounded-full shadow-[0_0_12px_#3b82f6] animate-bounce"></div>

      {/* STYLIZED NIGHT MOUNTAIN DUNES BACKGROUND (SVG with glowing cyan outline) */}
      <div className="absolute inset-x-0 bottom-0 lg:bottom-12 h-[350px] w-full pointer-events-none overflow-hidden z-0 select-none opacity-40">
        <svg className="w-full h-full min-w-[1440px]" viewBox="0 0 1440 320" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          {/* Dune Layer 1 (Dark purple-navy) */}
          <path d="M0,240 C320,180 640,300 960,220 C1280,140 1360,260 1440,230 L1440,320 L0,320 Z" fill="url(#duneGrad1)" />
          
          {/* Dune Layer 2 (Deep cosmic blue with glowing blue edge line) */}
          <path d="M0,180 C280,240 560,110 840,190 C1120,270 1280,150 1440,210" stroke="#00d2ff" strokeWidth="2.5" className="drop-shadow-[0_0_10px_#00c2ff]" />
          <path d="M0,180 C280,240 560,110 840,190 C1120,270 1280,150 1440,210 L1440,320 L0,320 Z" fill="url(#duneGrad2)" />
          
          {/* Dune Layer 3 (Highest glowing peak) */}
          <path d="M0,130 C360,190 720,70 1080,160 C1320,220 1380,110 1440,150" stroke="#3b82f6" strokeWidth="1.5" className="drop-shadow-[0_0_8px_#3b82f6]" strokeDasharray="3 3" />
          <path d="M0,130 C360,190 720,70 1080,160 C1320,220 1380,110 1440,150 L1440,320 L0,320 Z" fill="url(#duneGrad3)" />

          <defs>
            <linearGradient id="duneGrad1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0b0e27" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="#020208" stopOpacity="1"/>
            </linearGradient>
            <linearGradient id="duneGrad2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d143c" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#010103" stopOpacity="1"/>
            </linearGradient>
            <linearGradient id="duneGrad3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#121d5c" stopOpacity="0.4"/>
              <stop offset="100%" stopColor="#010102" stopOpacity="1"/>
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Hero Header Frame */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2.5 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full text-blue-400 text-xs font-semibold shadow-[0_0_15px_rgba(59,130,246,0.15)] animate-pulse">
              <Radio className="w-4 h-4 text-cyan-400" />
              <span>Sideload Android Client v2.0.4 • Stable Pipeline</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              Where AI Coding Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 drop-shadow-[0_0_30px_rgba(34,211,238,0.2)]">Developer Social Messaging.</span>
            </h1>

            <p className="text-gray-400 text-base sm:text-lg max-w-xl font-normal leading-relaxed">
              Experience **Qynt AI**—the ultimate hybrid hub for software creators. Sideload our secure light APK to chat with powerful deep reasoning models, execute isolated script sandboxes, sync persistent directory registries, and seamlessly text or DM other developers on a unified decentralized social node.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={handleTriggerApkDownload}
                className="flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 active:from-blue-700 active:to-cyan-600 text-white font-extrabold text-sm px-8 py-4.5 rounded-2xl transition-all shadow-[0_8px_30px_rgb(59,130,246,0.35)] cursor-pointer group"
              >
                <Download className="w-5 h-5 group-hover:scale-115 transition-transform" />
                <span>Download Client APK</span>
              </button>

              <div className="flex items-center space-x-3 justify-center sm:justify-start">
                <button 
                  onClick={() => {
                    const el = document.getElementById("features-section");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-12 h-12 rounded-full bg-[#0d143c]/60 hover:bg-[#121c54]/70 border border-blue-500/20 hover:border-cyan-400/40 flex items-center justify-center text-cyan-400 shadow-md transition-all group cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-cyan-400 translate-x-0.5 group-hover:scale-110 transition-transform" />
                </button>
                <span className="text-xs font-bold text-gray-300">Explore Interactive Network</span>
              </div>
            </div>

            {downloadError && (
              <div className="p-4 bg-red-950/40 border border-red-500/30 text-red-400 font-mono text-xs rounded-2xl max-w-lg leading-relaxed shadow-sm">
                ⚠️ {downloadError}
              </div>
            )}

            {/* Quick trust metrics */}
            <div className="pt-6 border-t border-slate-900 grid grid-cols-3 gap-4 text-center sm:text-left select-none">
              <div>
                <p className="text-2xl font-black text-white">100%</p>
                <p className="text-[11px] text-gray-400 font-medium">Verified Code-Safe</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">End-to-End</p>
                <p className="text-[11px] text-gray-400 font-medium">Secure Isolated DMs</p>
              </div>
              <div>
                <p className="text-2xl font-black text-white">4.9/5</p>
                <p className="text-[11px] text-gray-400 font-medium">Community Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Right Content - Stunning Dark-Themed Phone CSS Mockup (Interactive Qynt AI Chat Screen) */}
          <div className="lg:col-span-5 relative flex items-center justify-center select-none" id="smart-mockup">
            
            {/* High-intensity glowing objects behind phone */}
            <div className="absolute w-[240px] h-[240px] bg-cyan-500/10 rounded-full blur-3xl -top-5 -right-5 z-0 animate-pulse"></div>
            <div className="absolute w-[220px] h-[220px] bg-blue-500/10 rounded-full blur-2xl -bottom-5 -left-5 z-0"></div>

            {/* White Phone Case Outer Body with subtle blue/cyan outline drop glow */}
            <div className="relative mx-auto w-[315px] h-[640px] bg-[#0c0f1d] rounded-[52px] shadow-[0_0_50px_rgba(34,211,238,0.15)] border-[10px] border-slate-900 overflow-hidden flex flex-col ring-1 ring-blue-500/20 z-10">
              
              {/* Speaker Bar & Lens Notch (Modern AppLand Style Notch) */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-30 flex items-center justify-center">
                <div className="w-16 h-1 bg-white/20 rounded-full"></div>
                <div className="w-2 h-2 bg-white/10 rounded-full ml-2"></div>
              </div>

              {/* Internal Screen Content - Dark Chat Theme */}
              <div className="flex-1 bg-[#05070e] flex flex-col pt-10 pb-5 px-4 overflow-y-auto no-scrollbar">
                
                {/* Device header stats bar */}
                <div className="flex items-center justify-between mb-2 mt-1 px-1">
                  <span className="text-[9px] font-black text-slate-400 font-mono">09:41</span>
                  <div className="flex items-center space-x-1.5">
                    <span className="text-[8px] font-bold text-cyan-400 bg-cyan-950/40 border border-cyan-800/30 px-1.5 py-0.2 rounded font-mono">SECURE</span>
                    <div className="w-3.5 h-2 bg-slate-700 rounded-xs"></div>
                  </div>
                </div>

                {/* Secure Chat Nav: Target nodes & active status */}
                <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-slate-900">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-full bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center relative shadow-inner">
                      <Zap className="w-4 h-4 text-cyan-400 animate-bounce" />
                      <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full border border-[#05070e]"></span>
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-white tracking-wide">Qynt Messaging Port</h4>
                      <p className="text-[8px] text-cyan-400 font-mono uppercase tracking-widest">Active Channel #dev-82</p>
                    </div>
                  </div>
                  <img
                    src={MOCK_USER_SNEHUU.avatarUrl}
                    className="w-7 h-7 rounded-full border border-slate-800 bg-slate-950"
                    alt="User profile"
                  />
                </div>

                {/* Chat Message Scrollport */}
                <div className="flex-1 space-y-3 text-left">
                  
                  {/* Message 1 (Snehuu Guest User) */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] text-gray-400 font-extrabold font-mono">@Snehuu</span>
                      <span className="text-[7.5px] text-slate-500 font-mono">09:41</span>
                    </div>
                    <div className="bg-blue-600/90 text-white p-3 rounded-2xl rounded-tr-xs text-[10px] leading-relaxed shadow-sm">
                      Can we design the Express/Vite server integration route and test compile it safely inside the cloud sandbox environment? Let's check permissions.
                    </div>
                  </div>

                  {/* Message 2 (Qynt AI responses) */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] text-cyan-300 font-extrabold font-mono flex items-center space-x-1">
                        <Zap className="w-2.5 h-2.5 text-cyan-400 animate-spin" />
                        <span>Qynt AI Agent</span>
                      </span>
                      <span className="text-[7.5px] text-slate-500 font-mono">09:42</span>
                    </div>
                    <div className="bg-[#121c42]/80 border border-cyan-500/20 text-gray-200 p-3 rounded-2xl rounded-tl-xs text-[10px] space-y-2 leading-relaxed shadow-xs">
                      <p>Affirmative. Booting Node environment in cloud sandbox #42. Injecting Vite bundle modules. Executing payload:</p>
                      <div className="bg-slate-950 p-2 rounded-lg border border-slate-900 font-mono text-[8px] text-emerald-400 overflow-x-auto whitespace-pre no-scrollbar leading-normal">
                        {`const app = express();
app.use(vite.middlewares);
app.listen(3000, () => {
  console.log("Compile live!");
});`}
                      </div>
                      <div className="flex items-center space-x-1 text-[8.5px] text-cyan-400 font-mono font-bold pt-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                        <span>$ sandbox_telemetry : ok (0.02s)</span>
                      </div>
                    </div>
                  </div>

                  {/* Message 3 (QyntDev system responses) */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] text-indigo-400 font-extrabold font-mono">@QyntDev</span>
                      <span className="text-[7.5px] text-slate-500 font-mono">09:43</span>
                    </div>
                    <div className="bg-[#181d30]/75 border border-slate-800 text-gray-300 p-3 rounded-2xl rounded-tr-xs text-[10px] leading-relaxed shadow-xs">
                      This feels incredibly fast, Snehuu! My workspace files synced automatically via Firestore. Channel #dev-82 compiler nodes scaled perfectly. 🚀
                    </div>
                  </div>

                  {/* Typing Indicator */}
                  <div className="flex items-center space-x-1.5 pt-1 text-slate-500 select-none">
                    <span className="text-[8px] font-mono leading-none">Qynt AI is thinking</span>
                    <div className="flex space-x-0.7">
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce animate-delay-150"></span>
                      <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce animate-delay-300"></span>
                    </div>
                  </div>

                </div>

                {/* Interactive Bottom Input Area */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (phoneChatText.trim() === "kimi-powershell-activate") {
                      setShowSecretModal(true);
                      setPhoneChatText("");
                    }
                  }}
                  className="mt-4 pt-3 border-t border-slate-900 flex items-center space-x-2"
                >
                  <div className="flex-1 bg-slate-950 border border-slate-800 rounded-full px-3 py-1.5 flex items-center justify-between text-slate-305">
                    <input
                      type="text"
                      placeholder="Type diagnostic or DM message..."
                      value={phoneChatText}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPhoneChatText(val);
                        if (val.trim() === "kimi-powershell-activate") {
                          setShowSecretModal(true);
                          setPhoneChatText("");
                        }
                      }}
                      className="w-full bg-transparent border-none text-[10px] text-white focus:outline-none placeholder-slate-700 font-mono"
                    />
                    <Code className="w-3.5 h-3.5 text-slate-600 shrink-0" />
                  </div>
                  <button
                    type="submit"
                    className="w-7 h-7 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white scale-95 cursor-pointer shadow-md shadow-blue-500/20 active:scale-90 transition-transform hover:opacity-90 shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>

                {/* Connection check badge */}
                <div className="mt-3.5 pt-2 border-t border-slate-900/60 flex items-center justify-between text-[7.5px] font-mono font-medium text-slate-500">
                  <span>API Socket Tunnel</span>
                  <div className="flex items-center space-x-1">
                    <span className={`w-1.5 h-1.5 rounded-full ${apiOnline ? "bg-emerald-500 animate-ping" : "bg-slate-500"}`}></span>
                    <span className={apiOnline ? "text-emerald-400 font-bold" : "text-slate-500"}>
                      {apiOnline ? "Connected" : "Local Host"}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* WHY SECTION & KEY HIGHLIGHTS */}
      <section className="py-20 bg-[#040614] border-t border-b border-slate-900 relative z-10" id="why-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase bg-blue-500/10 text-blue-400 px-3.5 py-1 rounded-full font-bold border border-blue-500/20 shadow-md">
              Unified Platform Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              A New Era of Developer Networks
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              No more juggling between communication platforms and terminal code configurations. Qynt pairs them into a streamlined workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1 */}
            <div className="bg-[#080d2c]/65 backdrop-blur-md border border-slate-900 rounded-3xl p-8 hover:border-blue-500/30 transition-all shadow-[0_4px_30px_rgba(0,0,0,0.4)] space-y-4 group">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-400 flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs relative">
                <Cpu className="w-6 h-6 text-cyan-400" />
                <div className="absolute inset-0 bg-cyan-400/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-lg font-bold text-white">Interactive AI Pairings</h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-normal">
                Features customized server reasoning endpoints that perform deep thinking workflows in group chats or DM threads to suggest fixes, map structures, and write code blocks.
              </p>
            </div>

            {/* Box 2 */}
            <div className="bg-[#080d2c]/65 backdrop-blur-md border border-slate-900 rounded-3xl p-8 hover:border-blue-500/30 transition-all shadow-[0_4px_30px_rgba(0,0,0,0.4)] space-y-4 group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs relative">
                <Zap className="w-6 h-6 text-indigo-400 animate-pulse" />
                <div className="absolute inset-0 bg-indigo-400/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-lg font-bold text-white">Social Messaging & DMs</h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-normal">
                Communicate natively in safe isolated channels. Exchange ideas, upload files, copy syntax highlights, and message peers asynchronously on high-speed servers.
              </p>
            </div>

            {/* Box 3 */}
            <div className="bg-[#080d2c]/65 backdrop-blur-md border border-slate-900 rounded-3xl p-8 hover:border-blue-500/30 transition-all shadow-[0_4px_30px_rgba(0,0,0,0.4)] space-y-4 group">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 text-pink-400 flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs relative">
                <FileCode2 className="w-6 h-6 text-pink-400" />
                <div className="absolute inset-0 bg-pink-400/10 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h3 className="text-lg font-bold text-white">Instant Directory Syncing</h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed font-normal">
                Saves and indexes active files in high-organization workspace folders under your node profile. Sync and retrieve documents instantly to prevent project decay.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES INDEX */}
      <section className="py-20 bg-[#020208] relative z-10" id="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase bg-cyan-500/10 text-cyan-400 px-3.5 py-1 rounded-full font-bold border border-cyan-500/20 shadow-md">
              Features Index
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Powerful Modular Infrastructure
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Explore the individual services configured for software architects within our hybrid web client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURE_CARDS.map((card, i) => (
              <div 
                key={card.id || i}
                className="bg-[#050711]/90 backdrop-blur-sm hover:bg-[#0a0d20]/95 border border-slate-900 rounded-3xl p-6 transition-all duration-300 flex flex-col justify-between hover:border-cyan-500/30 shadow-[0_4px_20px_rgba(0,0,0,0.3)] relative overflow-hidden group select-none text-left"
              >
                {/* Visual Glow Corner */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold font-mono tracking-wider bg-[#0c1228] px-2.5 py-0.5 rounded-full border border-blue-500/20 text-cyan-400 uppercase">
                      {card.badge}
                    </span>
                    <span className="text-xs text-slate-600 font-mono">0{i+1}</span>
                  </div>
                  <h3 className="text-base font-bold text-white tracking-tight">{card.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-900 mt-4 text-[11px] font-mono font-semibold text-slate-500 group-hover:text-cyan-400 flex items-center space-x-1 transition-colors">
                  <span>Isolated module active</span>
                  <ChevronRight className="w-3.5 h-3.5 text-cyan-550" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SCREENSHOTS / HIGHLIGHTS CAROUSEL */}
      <section className="py-20 bg-[#040614] border-t border-slate-900 relative z-10" id="screenshots-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Carousel controller */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <span className="text-xs uppercase bg-indigo-500/10 text-indigo-400 px-3.5 py-1 rounded-full font-bold border border-indigo-500/20 shadow-md">
                Application Screenshots
              </span>
              <h2 className="text-3xl font-extrabold text-white tracking-tight">
                Inspect the Modern Internal Interface
              </h2>
              <p className="text-gray-400 text-sm leading-relaxed">
                Qynt interfaces are thoroughly engineered to be high-performance, clutter-free, and eye-friendly, avoiding low-end telemetry visual noise.
              </p>

              <div className="space-y-3 pt-4">
                {SCREENSHOTS_DATA.map((scr, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveScreenshot(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center space-x-4 cursor-pointer outline-none ${
                      activeScreenshot === idx
                        ? "bg-[#0c122e]/90 border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.15)]"
                        : "bg-transparent border-transparent hover:bg-slate-900/40"
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold font-mono text-sm ${
                      activeScreenshot === idx ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xs" : "bg-[#0b0e1b] border border-slate-900 text-slate-500"
                    }`}>
                      0{idx + 1}
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${activeScreenshot === idx ? "text-white" : "text-gray-400"}`}>{scr.title}</h4>
                      {activeScreenshot === idx && (
                        <p className="text-slate-400 text-[11px] mt-1 font-normal leading-relaxed">{scr.subtitle}</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Display Mock screens */}
            <div className="lg:col-span-7 flex justify-center">
              <div className="w-full max-w-xl aspect-video rounded-3xl bg-[#030614] border border-slate-900 p-2.5 shadow-[0_15px_50px_rgba(0,0,0,0.6)] relative overflow-hidden group select-none">
                {/* Absolute Glows under the window */}
                <div className="absolute w-[200px] h-[200px] bg-indigo-500/10 rounded-full blur-3xl top-10 left-10 pointer-events-none"></div>

                <div className="absolute top-3 left-4 flex items-center space-x-1.5 z-20">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 opacity-60"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 opacity-60"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 opacity-60"></span>
                </div>
                <div className="absolute top-2.5 right-4 font-mono text-[9px] text-gray-500 z-20">
                  qynt-active-session.sh
                </div>

                <div className={`w-full h-full rounded-2xl bg-gradient-to-tr ${SCREENSHOTS_DATA[activeScreenshot].gradient} p-8 flex flex-col justify-between relative border border-white/5`}>
                  
                  {/* Glass decoration */}
                  <div className="absolute inset-x-0 top-0 h-1/2 bg-white/5 backdrop-blur-3xl -skew-y-12"></div>
                  
                  <div className="relative z-10 flex items-center space-x-3.5 bg-black/40 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10 self-start text-[10px] text-gray-200 font-mono font-bold">
                    <Terminal className="w-4 h-4 text-cyan-400 animate-pulse" />
                    <span>$ qynt_terminal --social-port --main</span>
                  </div>

                  <div className="relative z-10 text-white space-y-3 max-w-sm text-left">
                    <span className="text-[10px] font-bold font-mono tracking-widest bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10 uppercase">
                      Active Workspace Portal
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black leading-snug tracking-tight">
                      {SCREENSHOTS_DATA[activeScreenshot].title}
                    </h3>
                    <p className="text-xs text-gray-300 font-normal leading-relaxed">
                      {SCREENSHOTS_DATA[activeScreenshot].subtitle}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECURE SIDE-LOADING AND SIGNATURE VERIFICATION */}
      <section className="py-20 bg-[#040614] border-t border-b border-slate-900 relative z-10" id="download-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase bg-blue-500/10 text-blue-400 px-3.5 py-1 rounded-full font-bold border border-blue-500/20 shadow-md">
              Sideloading Guard
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Secured Sideloading Blueprint
            </h2>
            <p className="text-slate-400 text-sm">
              Safely configure and authenticate the executable Android packages directly on your machine.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#050711]/60 backdrop-blur-md border border-slate-900 rounded-3xl p-7 text-left space-y-3.5 shadow-xs relative overflow-hidden group">
              <span className="text-2xl font-black font-mono text-cyan-400/20 block border-b border-slate-900 pb-1.5 animate-pulse">
                01
              </span>
              <h4 className="text-white text-sm font-bold">Transfer & Open Pak</h4>
              <p className="text-slate-400 text-xs leading-relaxed font-normal">
                After requesting APK downloading above, verify the localized filename <span className="text-cyan-400 font-bold font-mono">qynt_ai.apk</span> inside your phone directory.
              </p>
            </div>

            <div className="bg-[#050711]/60 backdrop-blur-md border border-slate-900 rounded-3xl p-7 text-left space-y-3.5 shadow-xs relative overflow-hidden group">
              <span className="text-2xl font-black font-mono text-cyan-400/20 block border-b border-slate-900 pb-1.5">
                02
              </span>
              <h4 className="text-white text-sm font-bold">Permit Unknown Sources</h4>
              <p className="text-slate-400 text-xs leading-relaxed font-normal">
                Navigate to your Android System Security. Toggle authorizing installation permissions for external sources on your default web browser app.
              </p>
            </div>

            <div className="bg-[#050711]/60 backdrop-blur-md border border-slate-900 rounded-3xl p-7 text-left space-y-3.5 shadow-xs relative overflow-hidden group">
              <span className="text-2xl font-black font-mono text-cyan-400/20 block border-b border-slate-900 pb-1.5">
                03
              </span>
              <h4 className="text-white text-sm font-bold">Launch & Network Chat</h4>
              <p className="text-slate-400 text-xs leading-relaxed font-normal">
                Boot Qynt client on your smartphone, authorize with your token strings, and begin compiling files and messaging peers securely on-the-go!
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* SPOTLIGHT PROFILE REPRESENTATIVE */}
      <section className="py-16 bg-[#040614] border-t border-slate-900 relative z-10" id="spotlight-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="text-center max-w-sm mx-auto mb-8">
            <h3 className="text-lg font-black text-white tracking-tight">Community Spotlight Profile</h3>
            <p className="text-slate-400 text-xs mt-1">Verify real node folders, files and database synchronization.</p>
          </div>
          
          <div className="w-full max-w-md bg-[#050711]/95 border border-slate-900 rounded-3xl p-7 relative overflow-hidden group hover:border-cyan-500/30 transition-colors shadow-2xl text-left">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="flex items-center space-x-4 mb-4">
              <img
                src={MOCK_USER_SNEHUU.avatarUrl}
                alt={MOCK_USER_SNEHUU.username}
                className="w-13 h-13 rounded-full border border-cyan-500/30 bg-slate-950 group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div>
                <h4 className="text-white text-sm font-black flex items-center space-x-2">
                  <span>{MOCK_USER_SNEHUU.displayName}</span>
                  <span className="text-[9px] font-bold bg-[#0c1232] text-cyan-400 py-0.5 px-2.5 rounded-full border border-cyan-500/20 uppercase font-mono">Lead dev</span>
                </h4>
                <p className="text-cyan-450 text-xs font-mono hover:text-cyan-400 transition-colors cursor-pointer" onClick={() => setHash("#/u/QyntDev")}>
                  @{MOCK_USER_SNEHUU.username}
                </p>
              </div>
            </div>

            <p className="text-gray-400 text-xs leading-relaxed mb-4">
              {MOCK_USER_SNEHUU.bio}
            </p>

            <div className="flex justify-between items-center text-[10.5px] font-mono pt-3.5 border-t border-slate-900">
              <span className="text-slate-500">Created {MOCK_USER_SNEHUU.joinedDate}</span>
              <button
                onClick={() => setHash("#/u/QyntDev")}
                className="flex items-center space-x-1 text-cyan-450 hover:text-cyan-400 font-bold transition-colors cursor-pointer bg-transparent border-none"
                id="view-spotlight-profile"
              >
                <span>View registered assets</span>
                <ChevronRight className="w-4 h-4 text-cyan-400" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING GESTURE CODE LOG - DYNAMIC & HIGH-RES DIALOG GATE */}
      {showSecretModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300 px-4">
          <div className="bg-[#050711] border border-slate-900 rounded-[32px] p-8 max-w-md w-full relative space-y-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-cyan-950 border border-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto text-cyan-400">
                <LockKeyhole className="w-7 h-7 animate-pulse" />
              </div>
              <h2 className="text-xl font-bold text-white font-sans tracking-tight">Root Hardware Unlocked</h2>
              <p className="text-slate-400 text-xs font-mono">Input secure credentials key to open socket</p>
            </div>

            {blockedFeatures.includes("terminal") ? (
              <div className="space-y-4 text-center">
                <div className="p-4 bg-red-950/40 border border-red-500/30 text-red-400 font-mono text-xs rounded-2xl leading-relaxed text-left">
                  🚫 ACCESS PORT LOCKED: Secure administrative terminal portals are blocked on this profile device.
                </div>
                <button
                  onClick={() => setShowSecretModal(false)}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-gray-400 py-3 rounded-xl text-xs font-mono font-bold transition-colors cursor-pointer"
                >
                  Close Terminal Socket
                </button>
              </div>
            ) : (
              <div className="space-y-4 text-left">
                <div>
                  <label className="block text-[10px] text-slate-500 font-mono uppercase font-bold tracking-wider mb-2">
                    Security Authority passphrase
                  </label>
                  <input
                    type="password"
                    value={secretPassword}
                    onChange={(e) => setSecretPassword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSecretSubmit();
                    }}
                    className="w-full bg-[#020205] border border-slate-850 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-700 focus:outline-none focus:border-cyan-500 font-mono"
                    placeholder="Input console token key..."
                    autoFocus
                  />
                </div>

                {secretError && (
                  <p className="text-xs font-mono font-bold text-red-400">{secretError}</p>
                )}

                {feedbackSuccess && (
                  <p className="text-xs font-mono font-bold text-emerald-400">{feedbackSuccess}</p>
                )}

                <div className="flex space-x-3 pt-2">
                  <button
                    onClick={() => setShowSecretModal(false)}
                    className="flex-1 bg-slate-900 hover:bg-slate-800 text-slate-400 py-3 rounded-xl text-xs font-mono font-semibold transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSecretSubmit}
                    className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 active:from-blue-700 active:to-cyan-600 text-white py-3 rounded-xl text-xs font-bold font-mono transition-all duration-200 cursor-pointer shadow-md"
                  >
                    Authorize Session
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
