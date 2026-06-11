import React, { useState, useEffect } from "react";
import { MessageSquare, Download, Menu, X, Terminal, ShieldAlert, Cpu } from "lucide-react";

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

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1a1a1a] py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => navigateTo("#/")}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1a1a1a] to-[#222222] border border-brand/40 flex items-center justify-center relative shadow-[0_0_15px_rgba(76,175,80,0.1)] group-hover:border-brand transition-all duration-300">
              <span className="text-xl font-bold text-brand group-hover:scale-110 transition-transform duration-300">Q</span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-brand rounded-full border-2 border-[#0a0a0a] animate-pulse"></span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-lg font-bold tracking-tight text-white">Qynt AI</span>
                <span className="text-[9px] font-medium bg-brand/10 border border-brand/20 text-brand px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                  Reasoning
                </span>
              </div>
              <p className="text-[10px] text-gray-500 font-mono">qyntai.online</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 bg-[#141414] border border-[#1a1a1a] px-1.5 py-1 rounded-full">
            <button
              onClick={() => navigateTo("#/")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                isActive("#/")
                  ? "bg-brand text-black font-semibold shadow-md"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo("#/u/QyntDev")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                isActive("#/u")
                  ? "bg-brand text-black font-semibold shadow-md"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Spotlight Profile
            </button>
            <button
              onClick={() => navigateTo("#/download")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                isActive("#/download")
                  ? "bg-brand text-black font-semibold shadow-md"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              Download APK
            </button>
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => navigateTo("#/login")}
              className={`text-xs font-medium px-4 py-2 rounded-lg transition-all ${
                isActive("#/login") || isActive("#/signup")
                  ? "text-brand"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => navigateTo("#/download")}
              className="flex items-center space-x-1.5 bg-brand hover:bg-brand-hover text-black text-xs font-semibold px-4 py-2 rounded-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 shadow-[0_4px_12px_rgba(76,175,80,0.2)]"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download App</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => navigateTo("#/login")}
              className="text-xs text-gray-400 hover:text-white px-2 py-1"
            >
              Sign In
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-400 hover:text-white p-1 rounded-lg hover:bg-white/5"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-y-0 right-0 w-full sm:max-w-xs bg-[#141414] border-l border-[#1a1a1a] z-50 p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-300">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg bg-brand/15 border border-brand flex items-center justify-center">
                  <span className="text-brand font-bold text-sm">Q</span>
                </div>
                <span className="text-white font-semibold">Qynt AI Navigation</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2 pt-4">
              <button
                onClick={() => navigateTo("#/")}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center space-x-3 ${
                  isActive("#/") ? "bg-brand/10 text-brand border border-brand/20" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>🏠 Home Portal</span>
              </button>
              <button
                onClick={() => navigateTo("#/u/QyntDev")}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center space-x-3 ${
                  isActive("#/u") ? "bg-brand/10 text-brand border border-brand/20" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>🙋‍♂️ Spotlight Profile (@QyntDev)</span>
              </button>
              <button
                onClick={() => navigateTo("#/download")}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium flex items-center space-x-3 ${
                  isActive("#/download") ? "bg-brand/10 text-brand border border-brand/20" : "text-gray-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <span>📲 Download Mobile client</span>
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-6 border-t border-[#1a1a1a]">
            <button
              onClick={() => navigateTo("#/login")}
              className="w-full text-center py-2.5 rounded-xl text-xs font-semibold text-white bg-[#0a0a0a] border border-[#1a1a1a] hover:bg-[#1a1a1a]"
            >
              Sign In Account
            </button>
            <button
              onClick={() => navigateTo("#/download")}
              className="w-full text-center py-2.5 rounded-xl text-xs font-semibold bg-brand text-black flex items-center justify-center space-x-2"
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
