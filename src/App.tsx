import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import UserProfileView from "./components/UserProfile";
import DownloadView from "./components/Download";
import AdminPanel from "./components/AdminPanel";
import Auth from "./components/Auth";
import NotFound from "./components/NotFound";

export default function App() {
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash);
      // Reset scroll state on navigation
      window.scrollTo({ top: 0, behavior: "instant" as any });
    };

    window.addEventListener("hashchange", handleHashChange);

    // Pathname-to-Hash transition handler for direct public URLs (e.g., /u/username)
    const pathname = window.location.pathname;
    if (pathname.startsWith("/u/")) {
      const username = pathname.substring(3).trim();
      if (username) {
        const targetHash = `#/u/${username}`;
        window.location.hash = targetHash;
        setCurrentHash(targetHash);
      }
    }

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Simple, elegant Router state mapping
  const renderCurrentPage = () => {
    const hash = currentHash || "#/";

    // 1. HOME PORTAL
    if (hash === "#/" || hash === "#" || hash === "") {
      return <Home setHash={setCurrentHash} />;
    }

    // 2. DOWNLOAD PORTAL
    if (hash === "#/download") {
      return <DownloadView />;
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
        return <UserProfileView usernameParam={usernameParam} setHash={setCurrentHash} />;
      }
    }

    // 6. DEFAULT UNRESOLVABLE LOGS (404)
    return <NotFound setHash={setCurrentHash} />;
  };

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
