import React, { useState, useEffect } from "react";
import { Terminal, Shield, Github, Heart, MessageSquare, ExternalLink, Smartphone } from "lucide-react";

interface FooterProps {
  setHash: (hash: string) => void;
}

export default function Footer({ setHash }: FooterProps) {
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const navigateTo = (hash: string) => {
    setHash(hash);
    window.location.hash = hash;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-16 pb-8 text-xs relative overflow-hidden transition-all duration-300 bg-[#020208] border-t border-slate-900 text-gray-400">
      {/* Background radial lines */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-blue-500/5 to-transparent pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12 text-left">
          {/* Logo & Description */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigateTo("#/")}>
              <div className="w-8 h-8 rounded-lg flex items-center justify-center border bg-slate-950 border-cyan-500/30 shadow-[0_0_10px_rgba(34,211,238,0.15)]">
                <Smartphone className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-base font-bold tracking-tight text-white">
                Qynt AI
              </span>
            </div>
            <p className="font-normal leading-relaxed text-sm max-w-sm text-gray-400">
              An advanced mobile coding agent and unified developer social messaging paradigm, driving local files local index registries, cloud sandboxed code compiles, and multi-turn deep reasoning loops.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <span className="flex items-center space-x-1 font-mono text-[10px] px-2 py-1 rounded border bg-[#050711] border-slate-900 text-gray-400">
                <Shield className="w-3.5 h-3.5 text-cyan-400" />
                <span>SSL Encrypted</span>
              </span>
              <span className="flex items-center space-x-1 font-mono text-[10px] px-2 py-1 rounded border bg-[#050711] border-slate-900 text-gray-400">
                <Terminal className="w-3.5 h-3.5 text-cyan-404" />
                <span>Sandbox V2</span>
              </span>
            </div>
          </div>

          {/* Quick Navigations */}
          <div className="space-y-4">
            <h4 className="font-semibold text-xs tracking-wider uppercase text-gray-300">
              Application
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navigateTo("#/")} className="transition-colors text-gray-400 hover:text-white cursor-pointer bg-transparent border-none">
                  Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("#/download")} className="transition-colors text-gray-400 hover:text-white cursor-pointer bg-transparent border-none">
                  Download Client (APK)
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("#/signup")} className="transition-colors text-gray-400 hover:text-white cursor-pointer bg-transparent border-none">
                  Create Node Account
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo("#/u/QyntDev")} className="transition-colors flex items-center space-x-1 text-gray-400 hover:text-cyan-400 cursor-pointer bg-transparent border-none">
                  <span>View @QyntDev Profile</span>
                  <span className="text-[10px] font-semibold border px-2 py-0.1 rounded-full bg-[#0c1230] border-cyan-500/20 text-cyan-400 uppercase font-mono">Spot</span>
                </button>
              </li>
            </ul>
          </div>

          {/* System Control & Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-xs tracking-wider uppercase text-gray-300">
              Management
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/qyntai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors flex items-center space-x-1.5 text-gray-400 hover:text-white"
                >
                  <Github className="w-3.5 h-3.5 text-white" />
                  <span>@QyntAI GitHub</span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-50" />
                </a>
              </li>
              <li>
                <span className="font-mono text-[10px] flex items-center space-x-1 text-gray-500">
                  <span>API Base:</span>
                  <a href="https://qynt-ai-398550479414.us-west1.run.app" target="_blank" rel="noreferrer" className="hover:underline text-cyan-400">
                    Cloud Run V1
                  </a>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono border-t border-slate-900 text-gray-500">
          <div>
            <p>© {new Date().getFullYear()} Qynt AI. All rights systems active. Powered by Qynt Deep Reasoning.</p>
          </div>
          <div className="flex items-center space-x-1">
            <span>Built for developers on</span>
            <a href="https://qyntai.online" className="hover:underline text-cyan-400 font-bold">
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
