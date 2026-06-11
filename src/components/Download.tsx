import React from "react";
import {
  Download,
  Smartphone,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  ArrowRight,
  Clock,
  Apple
} from "lucide-react";
import { INSTALLED_GUIDE_STEPS } from "../data";

export default function DownloadView({ blockedFeatures = [] }: { blockedFeatures?: string[] }) {
  const [downloadError, setDownloadError] = React.useState("");
  
  // Custom QR Code drawing using inline SVG to ensure it never breaks
  const renderQrCodeSvg = () => {
    return (
      <svg
        viewBox="0 0 100 100"
        className="w-40 h-40 bg-white p-3 rounded-2xl shadow-[0_4px_20px_rgba(76,175,80,0.15)] mx-auto"
      >
        {/* Mock QR dots - fully stylized */}
        <polygon points="0,0 30,0 30,10 10,10 10,20 20,20 20,30 30,30 30,20 10,20 10,30 0,30" fill="#000" />
        <polygon points="70,0 100,0 100,30 70,30" fill="#000" />
        <rect x="75" y="5" width="20" height="20" fill="#fff" />
        <rect x="80" y="10" width="10" height="10" fill="#000" />
        
        <polygon points="0,70 30,70 30,100 0,100" fill="#000" />
        <rect x="5" y="75" width="20" height="20" fill="#fff" />
        <rect x="10" y="80" width="10" height="10" fill="#000" />
        
        {/* Extra modern randomized barcode node grids */}
        <rect x="40" y="10" width="5" height="5" fill="#4CAF50" />
        <rect x="50" y="5" width="10" height="5" fill="#000" />
        <rect x="45" y="20" width="15" height="5" fill="#000" />
        <rect x="5" y="40" width="15" height="10" fill="#000" />
        <rect x="25" y="45" width="5" height="10" fill="#000" />
        <rect x="35" y="40" width="10" height="5" fill="#4CAF50" />
        <rect x="55" y="45" width="10" height="10" fill="#000" />
        <rect x="40" y="60" width="20" height="5" fill="#000" />
        <rect x="35" y="70" width="5" height="15" fill="#000" />
        <rect x="50" y="80" width="15" height="5" fill="#4CAF50" />
        <rect x="80" y="40" width="15" height="15" fill="#000" />
        <rect x="75" y="65" width="5" height="15" fill="#000" />
        <rect x="85" y="70" width="10" height="10" fill="#000" />
        <rect x="90" y="90" width="10" height="10" fill="#000" />
        <rect x="70" y="90" width="10" height="5" fill="#4CAF50" />
        <rect x="25" y="85" width="5" height="5" fill="#000" />
      </svg>
    );
  };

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
    <div className="relative pt-24 pb-16 min-h-screen">
      <div className="ambient-glow"></div>
      <div className="ambient-glow-purple"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Main Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Text panel left */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-brand/10 border border-brand/20 px-3 py-1 rounded-full text-brand text-xs font-mono">
              <Smartphone className="w-4.5 h-4.5" />
              <span>Android Client Build Active (v2.0.4)</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-none bg-clip-text">
              Get Qynt AI
            </h1>
            
            <p className="text-lg text-gray-400 leading-relaxed">
              Compile, execute, and inspect your code packages localized on your portable device. Experience the power of the Kimi K2 Thinking pipeline anywhere, powered by a safe cloud cluster container backend.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-brand shrink-0" />
                <span>Zero tracker nodes, fully decentralized cloud sandbox</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-brand shrink-0" />
                <span>Complete terminal shell access for safe scripting on the go</span>
              </div>
              <div className="flex items-center space-x-3 text-sm text-gray-300">
                <CheckCircle2 className="w-5 h-5 text-brand shrink-0" />
                <span>Offline filesystem database partition synchronization</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <div className="flex-1 sm:flex-initial flex flex-col space-y-2">
                <button
                  onClick={handleTriggerApkDownload}
                  className="flex-1 sm:flex-initial flex items-center justify-center space-x-3 bg-brand hover:bg-brand-hover text-black font-extrabold text-sm px-8 py-4 rounded-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 shadow-lg cursor-pointer"
                >
                  <Download className="w-5 h-5" />
                  <span>Download APK Installer</span>
                </button>
                {downloadError && (
                  <p className="p-3 bg-red-950/20 border border-red-500/20 text-red-400 font-mono text-[10px] rounded-xl text-center leading-relaxed">
                    🚫 {downloadError}
                  </p>
                )}
              </div>
              
              {/* iOS Status Card */}
              <div className="flex-1 sm:flex-initial flex items-center justify-center space-x-2.5 bg-[#0a0a0a] border border-[#1a1a1a] px-6 py-4 rounded-xl text-gray-400">
                <Apple className="w-4.5 h-4.5 text-gray-600" />
                <div className="text-left">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-gray-600">iOS Version</span>
                  <span className="text-xs text-gray-500 font-medium">Coming soon to App Store</span>
                </div>
              </div>
            </div>
          </div>

          {/* QR Code and phone viewport panel right */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-8 text-center space-y-6 max-w-sm w-full shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-full blur-2xl"></div>
              
              <div className="space-y-1">
                <h3 className="text-white font-bold text-sm">Download Instantly via Mobile</h3>
                <p className="text-gray-500 text-[11px]">Scan this QR code with your portable smartphone camera</p>
              </div>

              {renderQrCodeSvg()}

              <div className="text-[11px] font-mono text-gray-400 bg-black/30 py-2 border border-[#1a1a1a] rounded-xl flex items-center justify-center space-x-1.5 px-3">
                <Clock className="w-3.5 h-3.5 text-brand" />
                <span>Redirecting safely to qyntai.online</span>
              </div>
            </div>
          </div>

        </div>

        {/* Step-by-Step Installation instructions */}
        <div className="py-12 border-t border-[#1a1a1a]">
          <div className="text-center mb-10 max-w-md mx-auto">
            <h2 className="text-xl sm:text-2xl font-bold text-white uppercase tracking-tight font-mono">APK Sideloading Instructions</h2>
            <p className="text-gray-500 text-xs mt-1">Easy guide to authorizing files in Android operating environments safely.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTALLED_GUIDE_STEPS.map((guide) => (
              <div
                key={guide.step}
                className="bg-[#141414] border border-[#1a1a1a] rounded-2xl p-6 relative flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="text-2xl font-black font-mono text-brand/20 border-b border-white/[0.03] pb-2 text-left">
                    {guide.step}
                  </div>
                  <h4 className="text-white text-sm font-bold font-mono">{guide.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{guide.description}</p>
                </div>
                {guide.tip && (
                  <div className="mt-4 pt-3 border-t border-white/[0.02] text-[10px] text-gray-500 leading-snug font-mono italic">
                    💡 Tips: {guide.tip}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
