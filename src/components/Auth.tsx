import React, { useState } from "react";
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  LockKeyhole,
  Github,
  Chrome,
  AlertCircle,
  CheckCircle2
} from "lucide-react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  GithubAuthProvider,
  signInWithPopup
} from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db, saveUserProfile } from "../firebase";

interface AuthProps {
  initialMode: "login" | "signup";
  setHash: (hash: string) => void;
}

export default function Auth({ initialMode, setHash }: AuthProps) {
  const [mode, setMode] = useState<"login" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const navigateTo = (hash: string) => {
    setHash(hash);
    window.location.hash = hash;
  };

  const handleModeToggle = (target: "login" | "signup") => {
    setMode(target);
    setFeedback(null);
    setEmail("");
    setUsername("");
    setPassword("");
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();
    const cleanUsername = username.trim();

    if (!cleanEmail || !cleanPassword || (mode === "signup" && !cleanUsername)) {
      setFeedback({ type: "error", text: "Please complete all mandatory credential inputs." });
      return;
    }

    if (mode === "signup" && cleanUsername.length < 3) {
      setFeedback({ type: "error", text: "Username must be at least 3 characters long." });
      return;
    }

    setLoading(true);

    if (mode === "signup") {
      try {
        // Create user in Firebase Auth
        const userCredential = await createUserWithEmailAndPassword(auth, cleanEmail, cleanPassword);
        const user = userCredential.user;

        // Initialize user profile in Firestore
        await saveUserProfile(user.uid, {
          username: cleanUsername,
          displayName: cleanUsername,
          avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${cleanUsername}&backgroundColor=4CAF50`,
          bio: "Active developer operating on Qynt AI network.",
          joinedDate: "June 2026",
          stats: {
            totalFilesSaved: 0,
            totalChats: 0,
            totalExecutions: 0
          },
          recentFiles: []
        });

        setFeedback({
          type: "success",
          text: `Account registry success for ${cleanEmail}! profile established in Firestore datastore.`
        });
        
        setTimeout(() => {
          navigateTo("#/");
        }, 1800);
      } catch (error: any) {
        setFeedback({
          type: "error",
          text: error.message || "An error occurred during profile creation."
        });
      } finally {
        setLoading(false);
      }
    } else {
      try {
        await signInWithEmailAndPassword(auth, cleanEmail, cleanPassword);
        setFeedback({
          type: "success",
          text: "Welcome back to Qynt AI! Initializing filesystem nodes and syncing chats..."
        });
        
        setTimeout(() => {
          navigateTo("#/");
        }, 1200);
      } catch (error: any) {
        setFeedback({
          type: "error",
          text: error.message || "Authentication failed. Please verify credentials."
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setFeedback(null);
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user already exists
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        const baseUsername = user.displayName?.toLowerCase().replace(/[^a-z0-9]/g, "") || user.email?.split("@")[0] || "user";
        const finalUsername = `${baseUsername}_${user.uid.slice(0, 5)}`;
        
        await saveUserProfile(user.uid, {
          username: finalUsername,
          displayName: user.displayName || finalUsername,
          avatarUrl: user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${finalUsername}&backgroundColor=4CAF50`,
          bio: "Active developer operating on Qynt AI network.",
          joinedDate: "June 2026",
          stats: {
            totalFilesSaved: 0,
            totalChats: 0,
            totalExecutions: 0
          },
          recentFiles: []
        });
      }

      setFeedback({
        type: "success",
        text: `Google Authentication success! Signed in as ${user.email || user.displayName}.`
      });

      setTimeout(() => {
        navigateTo("#/");
      }, 1200);
    } catch (error: any) {
      setFeedback({
        type: "error",
        text: error.message || "Google Authentication failed. Make sure the auth provider is enabled."
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGithubSignIn = async () => {
    setLoading(true);
    setFeedback(null);
    const provider = new GithubAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      // Check if user already exists
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        const baseUsername = user.displayName?.toLowerCase().replace(/[^a-z0-9]/g, "") || user.email?.split("@")[0] || "user";
        const finalUsername = `${baseUsername}_${user.uid.slice(0, 5)}`;
        
        await saveUserProfile(user.uid, {
          username: finalUsername,
          displayName: user.displayName || finalUsername,
          avatarUrl: user.photoURL || `https://api.dicebear.com/7.x/bottts/svg?seed=${finalUsername}&backgroundColor=4CAF50`,
          bio: "Active developer operating on Qynt AI network.",
          joinedDate: "June 2026",
          stats: {
            totalFilesSaved: 0,
            totalChats: 0,
            totalExecutions: 0
          },
          recentFiles: []
        });
      }

      setFeedback({
        type: "success",
        text: `GitHub Authentication success! Signed in as ${user.email || user.displayName}.`
      });

      setTimeout(() => {
        navigateTo("#/");
      }, 1200);
    } catch (error: any) {
      setFeedback({
        type: "error",
        text: error.message || "GitHub Authentication failed. Make sure the auth provider is enabled."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative pt-24 pb-16 min-h-screen flex items-center justify-center">
      <div className="ambient-glow"></div>
      <div className="ambient-glow-purple"></div>

      <div className="max-w-md w-full px-4 relative z-10">
        
        {/* Auth form Card */}
        <div className="bg-[#141414] border border-[#1a1a1a] rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-full blur-2xl"></div>

          <div className="text-center space-y-1.5">
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              {mode === "login" ? "Sign In to Qynt AI" : "Create Node Account"}
            </h2>
            <p className="text-gray-500 text-xs">
              {mode === "login"
                ? "Enter credentials to access saved cloud workspace environments"
                : "Register a verified developer identity to sync files and charts"}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-1.5">Choose Username</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="e.g. Snehuu"
                    className="w-full bg-black/40 border border-[#1a1a1a] rounded-xl px-4 py-2.5 pl-10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand font-mono"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. developer@qyntai.online"
                  className="w-full bg-black/40 border border-[#1a1a1a] rounded-xl px-4 py-2.5 pl-10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-1.5">System Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4 h-4 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-[#1a1a1a] rounded-xl px-4 py-2.5 pl-10 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-brand font-mono"
                />
              </div>
            </div>

            {feedback && (
              <div
                className={`p-3.5 border rounded-xl text-[10px] font-mono leading-relaxed flex items-center space-x-2.5 ${
                  feedback.type === "success"
                    ? "bg-emerald-950/20 border-emerald-500/20 text-emerald-400"
                    : "bg-red-950/20 border-red-500/20 text-red-400"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand hover:bg-brand-hover text-black py-3 rounded-xl text-xs font-extrabold font-mono transition-all duration-200 shadow-md flex items-center justify-center space-x-2"
            >
              <span>{loading ? "Decrypting tunnel..." : mode === "login" ? "Open Account Shell" : "Establish Profile Register"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Social login divider */}
          <div className="relative my-4 flex items-center justify-center text-[10px] font-mono text-gray-600 uppercase">
            <span className="absolute left-0 w-[40%] h-[1px] bg-[#1a1a1a]"></span>
            <span>Or auth with</span>
            <span className="absolute right-0 w-[40%] h-[1px] bg-[#1a1a1a]"></span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="flex items-center justify-center space-x-2 py-2 w-full bg-black/40 hover:bg-white/[0.02] border border-[#1a1a1a] rounded-xl text-[11px] text-gray-300 font-mono disabled:opacity-50"
            >
              <Chrome className="w-4 h-4 text-brand" />
              <span>Google SSO</span>
            </button>
            <button
              onClick={handleGithubSignIn}
              disabled={loading}
              className="flex items-center justify-center space-x-2 py-2 w-full bg-black/40 hover:bg-white/[0.02] border border-[#1a1a1a] rounded-xl text-[11px] text-gray-300 font-mono disabled:opacity-50"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Git</span>
            </button>
          </div>

          {/* Toggle label links between signup / signin */}
          <div className="text-center text-xs pt-2">
            {mode === "login" ? (
              <p className="text-gray-500">
                New user to Qynt?{" "}
                <button
                  type="button"
                  onClick={() => handleModeToggle("signup")}
                  className="text-brand hover:underline font-semibold"
                >
                  Create developer node →
                </button>
              </p>
            ) : (
              <p className="text-gray-500">
                Identified developer node?{" "}
                <button
                  type="button"
                  onClick={() => handleModeToggle("login")}
                  className="text-brand hover:underline font-semibold"
                >
                  Auth key signature →
                </button>
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
