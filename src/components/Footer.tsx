import React from "react";
import { Terminal, Shield, Github, Heart, MessageSquare, ExternalLink } from "lucide-react";

interface FooterProps {
  setHash: (hash: string) => void;
}

export default function Footer({ setHash }: FooterProps) {
  const navigateTo = (hash: string) => {
    setHash(hash);
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] pt-16 pb-8 text-xs relative overflow-hidden">
      {/* Background radial lines */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-brand/5 to-transparent pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigateTo("#/")}>
              <div className="w-8 h-8 rounded-lg bg-brand/10 border border-brand/30 flex items-center justify-center">
                <span className="text-brand font-bold text-base">Q</span>
              </div>
              <span className="text-white text-base font-bold tracking-tight">Qynt AI</span>
            </div>
            <p className="text-gray-400 font-normal leading-relaxed text-sm max-w-sm">
              An advanced mobile and cloud personal developer agent, driving local file compilation, cloud sandbox code execution, and high-degree thinking responses using custom deep reasoning protocols.
            </p>
            <div className="flex items-center space-x-3 text-gray-500 pt-2">
              <span className="flex items-center space-x-1 font-mono text-[10px] bg-[#141414] border border-[#1a1a1a] px-2 py-1 rounded">
                <Shield className="w-3.5 h-3.5 text-brand" />
                <span>SSL Encrypted</span>
              </span>
              <span className="flex items-center space-x-1 font-mono text-[10px] bg-[#141414] border border-[#1a1a1a] px-2 py-1 rounded">
                <Terminal className="w-3.5 h-3.5 text-[#a855f7]" />
                <span>Sandbox V2</span>
              </span>
            </div>
          </div>

          {/* Quick Navigations */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase text-gray-300">Application</h4>
            <ul className="space-y-2.5">
              <li>
                <button onClick={() => navigateTo("#/")} className="text-gray-400 hover:text-white transition-colors">
                  Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("#/download")} className="text-gray-400 hover:text-white transition-colors">
                  Download Client (APK)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("#/signup")} className="text-gray-400 hover:text-white transition-colors">
                  Create Node Account
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("#/u/QyntDev")} className="text-gray-400 hover:text-brand transition-colors flex items-center space-x-1">
                  <span>View @QyntDev Profile</span>
                  <span className="text-[10px] font-semibold bg-brand/10 border border-brand/20 text-brand px-1 py-0.1 rounded-full">Spot</span>
                </button>
              </li>
            </ul>
          </div>

          {/* System Control & Links */}
          <div className="space-y-4">
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase text-gray-300">Management</h4>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="https://github.com/qyntai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors flex items-center space-x-1.5"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>@QyntAI GitHub</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-50" />
                </a>
              </li>
              <li>
                <span className="text-gray-500 font-mono text-[10px] flex items-center space-x-1">
                  <span>API Base:</span>
                  <a href="https://qynt-ai-398550479414.us-west1.run.app" target="_blank" rel="noreferrer" className="text-brand hover:underline">
                    Cloud Run V1
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="border-t border-[#1a1a1a] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-500 text-[11px] font-mono">
          <div>
            <p>© {new Date().getFullYear()} Qynt AI. All rights systems active. Powered by Qynt Deep Reasoning.</p>
          </div>
          <div className="flex items-center space-x-1">
            <span>Built for developers on</span>
            <a href="https://qyntai.online" className="text-brand hover:underline">
              qyntai.online
            </a>
            <span>with</span>
            <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          </div>
        </div>
      </div>
    </footer>
  );
}
