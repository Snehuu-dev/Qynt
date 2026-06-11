import React from "react";
import { Terminal, ShieldAlert, ArrowLeft, Download, FileX } from "lucide-react";

interface NotFoundProps {
  setHash: (hash: string) => void;
}

export default function NotFound({ setHash }: NotFoundProps) {
  const navigateTo = (hash: string) => {
    setHash(hash);
    window.location.hash = hash;
  };

  return (
    <div className="relative pt-24 pb-16 min-h-screen flex items-center justify-center">
      <div className="ambient-glow"></div>
      <div className="ambient-glow-purple"></div>

      <div className="max-w-md w-full px-4 relative z-10">
        
        <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-8 shadow-2xl text-center space-y-6">
          <div className="w-14 h-14 bg-red-950/20 border border-red-500/20 text-red-500 rounded-2xl flex items-center justify-center mx-auto">
            <FileX className="w-7 h-7" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-black text-white tracking-tight">404 ERROR</h1>
            <p className="text-red-500 font-mono text-xs">EXCEPTION: COMPILER_TARGET_UNMAPPED_NODE</p>
          </div>

          <p className="text-gray-400 text-xs leading-relaxed max-w-sm mx-auto font-sans">
            The hash pointer <i>"{window.location.hash || '#'}"</i> does not resolve to any active segment on the qyntai.online environment tree.
          </p>

          <div className="p-4 bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl text-left font-mono text-[10px] space-y-1 text-gray-500">
            <div>&gt; SYSTEM_ROUTE_STATE: OFFLINE_ABORT</div>
            <div>&gt; TARGET_POINTER_HASH: UNKNOWN</div>
            <div>&gt; IP_REDIRECTION: RESOLVED_HOME</div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <button
              onClick={() => navigateTo("#/")}
              className="flex-1 py-3 px-4 rounded-xl bg-brand hover:bg-brand-hover text-black text-xs font-bold font-mono transition-transform duration-200 flex items-center justify-center space-x-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return to Portal</span>
            </button>
            
            <button
              onClick={() => navigateTo("#/download")}
              className="flex-1 py-3 px-4 rounded-xl text-gray-300 hover:text-white bg-black/40 hover:bg-white/[0.02] border border-[#1a1a1a] text-xs font-mono flex items-center justify-center space-x-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download APK Client</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
