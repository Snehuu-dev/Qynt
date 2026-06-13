import React, { useState, useEffect } from "react";
import { MessageSquare, Download, Menu, X, Terminal, ShieldAlert, Cpu, Smartphone } from "lucide-react";

interface HeaderProps {
  currentHash: string;
  setHash: (hash: string) => void;
}

export default function Header({ currentHash, setHash }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync hash state and close menu
  const navigateTo = (hash: string) => {
    setHash(hash);
    window.location.hash = hash;
    setMobileMenuOpen(false);
  };

  const isActive = (hash: string) => {
    if (hash === "" || hash === "#/") {
      return currentHash === "" || currentHash === "#/" || currentHash === "#";
    }
    return currentHash.startsWith(hash);
  };

  // The home is dark currently to support mountains layout beautifully
  const isHome = currentHash === "" || currentHash === "#/" || currentHash === "#" || currentHash === undefined;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#020208]/85 backdrop-blur-lg border-b border-white/5 py-3.5 shadow-[0_4px_30px_rgba(0,0,0,0.4)] text-white"
          : "bg-transparent py-5 text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => navigateTo("#/")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center relative transition-all duration-305 bg-slate-950 border border-cyan-500/30 shadow-[0_0_15px_rgba(34,211,238,0.15)] group-hover:border-cyan-400">
              <Smartphone className="w-5 h-5 text-cyan-405 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 bg-cyan-400 border-black animate-pulse"></span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-lg font-bold tracking-tight text-white group-hover:text-cyan-450 transition-colors">
                  Qynt AI
                </span>
                <span className="text-[9px] font-semibold border px-2 py-0.5 rounded-full uppercase tracking-wider bg-cyan-500/10 border-cyan-500/20 text-cyan-400 font-mono">
                  AppLand
                </span>
              </div>
              <p className="text-[10px] font-mono text-slate-500">qyntai.online</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 px-1.5 py-1 rounded-full bg-[#050711]/60 border border-white/5">
            <button
              onClick={() => navigateTo("#/")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                isActive("#/")
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                  : "text-gray-350 hover:text-white hover:bg-white/5"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo("#/u/QyntDev")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                isActive("#/u")
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                  : "text-gray-350 hover:text-white hover:bg-white/5"
              }`}
            >
              Spotlight Profile
            </button>
            <button
              onClick={() => navigateTo("#/download")}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 cursor-pointer ${
                isActive("#/download")
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md"
                  : "text-gray-350 hover:text-white hover:bg-white/5"
              }`}
            >
              Download APK
            </button>
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => navigateTo("#/download")}
              className="flex items-center space-x-1.5 text-xs font-bold px-4 py-2 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-md shadow-blue-500/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download App</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-gray-450 hover:text-white hover:bg-white/5 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-y-0 right-0 w-full sm:max-w-xs z-50 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300 bg-[#050711] border-l border-white/5 text-white">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-cyan-500/10 border border-cyan-500/20">
                  <span className="text-cyan-400 font-black text-sm">Q</span>
                </div>
                <span className="font-semibold text-white">Qynt Navigation</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 pt-4">
              <button
                onClick={() => navigateTo("#/")}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center space-x-3 cursor-pointer ${
                  isActive("#/")
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    : "text-gray-450 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>🏠 Home</span>
              </button>
              <button
                onClick={() => navigateTo("#/u/QyntDev")}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center space-x-3 cursor-pointer ${
                  isActive("#/u")
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    : "text-gray-450 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>🙋‍♂️ Spotlight Profile (@QyntDev)</span>
              </button>
              <button
                onClick={() => navigateTo("#/download")}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center space-x-3 cursor-pointer ${
                  isActive("#/download")
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                    : "text-gray-450 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>📲 Download Mobile client</span>
              </button>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-900">
            <button
              onClick={() => navigateTo("#/download")}
              className="w-full text-center py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Qynt AI</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
