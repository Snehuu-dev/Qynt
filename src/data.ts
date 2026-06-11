import { UserProfile, SavedFile } from "./types";

export const API_BASE_URL = "https://qynt-ai-398550479414.us-west1.run.app";

export const FEATURE_CARDS = [
  {
    id: "ai-chat",
    icon: "MessageSquare",
    title: "🤖 AI Chat",
    badge: "Deep Reasoning",
    description: "Engage with Qynt's advanced model leveraging high-cognitive thinking loops. Ideal for deep logical reasoning, complex code layout, and philosophical analysis.",
  },
  {
    id: "code-gen",
    icon: "Code",
    title: "💻 Code Generation",
    badge: "Multi-Language",
    description: "Write structural, elegant programs in HTML, CSS, JavaScript, Kotlin, Java, Python, Go, and Rust. Qynt generates fully-commented, complete microservices and UI blocks.",
  },
  {
    id: "code-exec",
    icon: "Play",
    title: "▶️ Code Execution",
    badge: "Cloud Sandbox",
    description: "Run scripts instantly in secure isolated virtual environments. Supports complete outputs and system environment telemetry for Python, JavaScript, and shell scripts.",
  },
  {
    id: "save-download",
    icon: "Save",
    title: "💾 Save & Download",
    badge: "Organized Workspace",
    description: "Organize files cleanly into logical work directories, view disk spaces, track histories, and download finished assets straight to your device with a single click.",
  }
];

export const MOCK_USER_SNEHUU: UserProfile = {
  username: "QyntDev",
  displayName: "Core Developer",
  avatarUrl: "https://api.dicebear.com/7.x/bottts/svg?seed=QyntDev&backgroundColor=4CAF50",
  bio: "Lead Systems Architect of Qynt AI. Engineering highly scalable microservices and sandbox execution nodes using deep reasoning algorithms.",
  joinedDate: "October 2025",
  stats: {
    totalFilesSaved: 142,
    totalChats: 2408,
    totalExecutions: 831
  },
  recentFiles: [
    {
      name: "sandbox_agent.py",
      path: "workspaces/ai/sandbox_agent.py",
      language: "python",
      size: "4.2 KB",
      createdAt: "2026-06-09 11:24",
      content: `import sys
import subprocess
import json

def run_in_sandbox(code_payload):
    print("[Qynt AI] Initializing execution context...")
    try:
        # Secure execution boundary
        result = exec(code_payload)
        return {"status": "success", "result": result}
    except Exception as e:
        return {"status": "failed", "error": str(e)}

if __name__ == "__main__":
    payload = "print('Hello from Sandbox!')"
    print(run_in_sandbox(payload))`
    },
    {
      name: "QyntClient.kt",
      path: "mobile/android/QyntClient.kt",
      language: "kotlin",
      size: "8.5 KB",
      createdAt: "2026-06-08 17:41",
      content: `package online.qyntai.app

import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.File

class QyntClient(private val endpoint: String = "https://qynt-ai-398550479414.us-west1.run.app") {
    private val client = OkHttpClient()

    fun fetchProfile(userId: String): String? {
        val request = Request.Builder()
            .url("$endpoint/user/$userId")
            .build()
        client.newCall(request).execute().use { response ->
            return if (response.isSuccessful) response.body?.string() else null
        }
    }
}`
    },
    {
      name: "canvas_particles.html",
      path: "web/experiments/canvas_particles.html",
      language: "html",
      size: "3.1 KB",
      createdAt: "2026-06-05 09:12",
      content: `<!DOCTYPE html>
<html lang="en">
<head>
    <style>
        body { margin: 0; background: #0a0a0a; overflow: hidden; }
        canvas { display: block; }
    </style>
</head>
<body>
    <canvas id="canvas"></canvas>
    <script>
        const canvas = document.getElementById('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        // Animated green node dots...
    </script>
</body>
</html>`
    }
  ]
};

export const INSTALLED_GUIDE_STEPS = [
  {
    step: "01",
    title: "Download the APK",
    description: "Click the prominent green Download button to obtain our official installation file safely onto your Android device."
  },
  {
    step: "02",
    title: "Enable Safe Unknown Sources",
    description: "Under Android Settings → Apps → Special Access → Install Unknown Apps, permit your web browser or file manager to install applications.",
    tip: "Qynt AI has zero tracker files, is completely open, safe, and operates under strict sandboxed system partitions."
  },
  {
    step: "03",
    title: "Launch & Connect",
    description: "Open Qynt AI and sign in to sync with your desktop. Instantly access the cloud engine, chat, and keep editing and compiling code on the go."
  }
];

export const MOCK_ADMIN_LOGS = [
  { id: 1, type: "user", text: "New registration: @QyntDev authenticated successfully", time: "2 mins ago" },
  { id: 2, type: "sandbox", text: "Sandbox #82 launched python3 script for session_3918a", time: "5 mins ago" },
  { id: 3, type: "file", text: "Saved static_assets.zip (12.4 MB) under /user/QyntDev/builds", time: "12 mins ago" },
  { id: 4, type: "alert", text: "Cloud compiler node #12 scaled (0.02s latency)", time: "25 mins ago" },
  { id: 5, type: "chat", text: "Processed chat payload with Deep Reasoning Thinking (942 tokens)", time: "44 mins ago" }
];
