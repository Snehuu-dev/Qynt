import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import UserProfileView from "./components/UserProfile";
import DownloadView from "./components/Download";
import AdminPanel from "./components/AdminPanel";
import Auth from "./components/Auth";
import NotFound from "./components/NotFound";
import { onAuthStateChanged } from "firebase/auth";
import { auth, getUserProfile } from "./firebase";
import { UserProfile } from "./types";

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash);
  const [currentUserProfile, setCurrentUserProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState<boolean>(true);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      // Reset scroll state on navigation
      window.scrollTo({ top: 0, behavior: "instant" as any });
    };

    window.addEventListener("hashchange", handleHashChange);

    // Pathname-to-Hash transition handler for direct public URLs (e.g., /user/username or /u/username)
    const pathname = window.location.pathname;
    if (pathname.startsWith("/user/")) {
      const username = pathname.substring(6).trim();
      if (username) {
        const targetHash = `#/u/${username}`;
        window.location.hash = targetHash;
        setCurrentHash(targetHash);
      }
    } else if (pathname.startsWith("/u/")) {
      const username = pathname.substring(3).trim();
      if (username) {
        const targetHash = `#/u/${username}`;
        window.location.hash = targetHash;
        setCurrentHash(targetHash);
      }
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setProfileLoading(true);
      if (user) {
        try {
          // Listen/fetch actual user profile configuration
          const profile = await getUserProfile(user.uid);
          setCurrentUserProfile(profile);
        } catch (err) {
          console.warn("Failed to load user policy data:", err);
        }
      } else {
        setCurrentUserProfile(null);
      }
      setProfileLoading(false);
    });

    return () => unsubscribe();
  }, [currentHash]);

  // Simple, elegant Router state mapping
  const renderCurrentPage = () => {
    const hash = currentHash || "#/";

    // 1. HOME PORTAL
    if (hash === "#/" || hash === "#" || hash === "") {
      return <Home setHash={setCurrentHash} blockedFeatures={currentUserProfile?.blockedFeatures || []} />;
    }

    // 2. DOWNLOAD PORTAL
    if (hash === "#/download") {
      return <DownloadView blockedFeatures={currentUserProfile?.blockedFeatures || []} />;
    }

    // 3. ADMIN CONTROL GATE
    if (hash === "#/admin") {
      return <AdminPanel setHash={setCurrentHash} />;
    }

    // 4. USER AUTH LOGIN PAGES
    if (hash === "#/login") {
      return <Auth initialMode="login" setHash={setCurrentHash} />;
    }
    if (hash === "#/signup") {
      return <Auth initialMode="signup" setHash={setCurrentHash} />;
    }

    // 5. USER PROFILE EXTENDS: /#/u/username
    if (hash.startsWith("#/u/")) {
      const usernameParam = hash.substring(4);
      if (usernameParam.trim().length > 0) {
        return <UserProfileView usernameParam={usernameParam} setHash={setCurrentHash} blockedFeatures={currentUserProfile?.blockedFeatures || []} />;
      }
    }

    // 6. DEFAULT UNRESOLVABLE LOGS (404)
    return <NotFound setHash={setCurrentHash} />;
  };

  // Render suspension message screen if target user is blocked by network
  if (currentUserProfile && currentUserProfile.blocked) {
    return (
      <div className="min-h-screen bg-[#060606] text-white flex flex-col items-center justify-center p-6 font-mono text-center">
        <div id="block-screen" className="max-w-md w-full bg-[#111111] border border-red-500/30 rounded-3xl p-8 space-y-6 shadow-[0_0_50px_rgba(239,68,68,0.1)] relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-red-600 animate-pulse"></div>
          
          <div className="w-16 h-16 bg-red-500/10 border border-red-500/30 rounded-full flex items-center justify-center mx-auto text-red-500">
            <span className="text-2xl font-black">🚫</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-lg font-bold text-red-500 uppercase tracking-wider">Access Suspension Directive</h1>
            <p className="text-[11px] text-gray-500">Security Rule Code: RF-403 | Node Blacklisted</p>
          </div>

          <p className="text-xs text-gray-300 leading-relaxed font-sans">
            Wait! The Qynt AI network administrators have suspended your account profile <span className="text-brand font-mono font-bold">@{currentUserProfile.username}</span> from accessing the central systems.
          </p>

          <div className="p-4 bg-black/45 border border-[#1d1d1d] rounded-2xl text-[10px] text-gray-400 text-left space-y-1.5">
            <div><span className="text-red-400 font-bold">Reason:</span> Terms of Use or diagnostic flooding detection.</div>
            <div><span className="text-red-400 font-bold">Scope:</span> Suspended globally from Qynt AI portals.</div>
            <div><span className="text-red-400 font-bold">Sync Gateway:</span> Local offline cache isolated.</div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                auth.signOut();
                setCurrentUserProfile(null);
              }}
              className="text-xs font-bold font-mono text-white bg-red-950/25 border border-red-500/30 hover:bg-red-910/35 transition-colors px-6 py-2.5 rounded-xl cursor-pointer"
            >
              🔓 Disconnect Active Node
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div id="qynt-portal" className="min-h-screen bg-dark-bg text-white flex flex-col relative">
      {/* Dynamic Navigation */}
      <Header currentHash={currentHash} setHash={setCurrentHash} />
      
      {/* Active Content Module */}
      <main className="flex-grow z-10 high-density-grid">
        {renderCurrentPage()}
      </main>

      {/* Dynamic system footer */}
      <Footer setHash={setCurrentHash} />
    </div>
  );
}
