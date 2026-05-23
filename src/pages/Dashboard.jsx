import React from "react";
import { useNavigate } from "react-router-dom";
import { BrainCircuit,BarChart3,History,Sparkles,ArrowRight,Activity,ShieldCheck, } from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();

  // Logged In User
  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

     

      {/* Page Content */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Welcome Section */}
        <div className="mb-12">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm text-indigo-200 mb-5">
            <Sparkles className="w-4 h-4" />
            AI Cognitive Dashboard
          </div>

          <h1 className="text-5xl font-black tracking-tight">
            Welcome back,
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">
              {" "} {user?.name || "User"}
            </span>
          </h1>

          <p className="mt-4 text-slate-400 text-lg max-w-2xl">
            Analyze emotions, customer reviews, and conversations
            using Gemini AI-powered sentiment intelligence.
          </p>

        </div>

        {/* Main Cards */}
        <div className="grid lg:grid-cols-2 gap-8">

          {/* Analyzer Card */}
          <div className="group bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl hover:border-indigo-500/30 transition-all duration-300">

            <div className="flex items-center justify-between">

              <div className="w-16 h-16 rounded-3xl bg-indigo-500/20 flex items-center justify-center">
                <BrainCircuit className="w-8 h-8 text-indigo-400" />
              </div>

              <div className="px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
                Gemini AI
              </div>

            </div>

            <h2 className="mt-8 text-3xl font-black">
              Sentiment Analyzer
            </h2>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Detect emotions, confidence scores, positive and
              negative sentiment instantly with AI-powered analysis.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <Activity className="w-5 h-5 text-emerald-400 mb-2" />

                <h3 className="text-2xl font-black">
                  95%
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  Accuracy
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <BarChart3 className="w-5 h-5 text-indigo-400 mb-2" />

                <h3 className="text-2xl font-black">
                  Live
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  Insights
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <ShieldCheck className="w-5 h-5 text-pink-400 mb-2" />

                <h3 className="text-2xl font-black">
                  Secure
                </h3>

                <p className="text-xs text-slate-400 mt-1">
                  Data
                </p>
              </div>

            </div>

            {/* Button */}
            <button
              onClick={() => navigate("/analyzer")}
              className="mt-10 w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 transition-all duration-300 flex items-center justify-center gap-2 text-lg font-semibold shadow-lg shadow-indigo-500/30"
            >
              Open Analyzer
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>

          </div>

          {/* History Card */}
          <div className="group bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl hover:border-emerald-500/30 transition-all duration-300">

            <div className="flex items-center justify-between">

              <div className="w-16 h-16 rounded-3xl bg-emerald-500/20 flex items-center justify-center">
                <History className="w-8 h-8 text-emerald-400" />
              </div>

              <div className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 text-xs font-semibold border border-emerald-500/20">
                History
              </div>

            </div>

            <h2 className="mt-8 text-3xl font-black">
              Analysis History
            </h2>

            <p className="mt-4 text-slate-400 leading-relaxed">
              Track previous sentiment analyses, review confidence
              metrics, and monitor emotional trends over time.
            </p>

            {/* Demo History */}
            <div className="space-y-4 mt-8">

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center justify-between">

                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                    Positive
                  </span>

                  <span className="text-xs text-slate-500">
                    92%
                  </span>

                </div>

                <p className="mt-3 text-sm text-slate-300">
                  “I absolutely love this product experience.”
                </p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <div className="flex items-center justify-between">

                  <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-semibold">
                    Negative
                  </span>

                  <span className="text-xs text-slate-500">
                    88%
                  </span>

                </div>

                <p className="mt-3 text-sm text-slate-300">
                  “The application feels slow and broken.”
                </p>
              </div>

            </div>

            {/* Button */}
            <button
              onClick={() => navigate("/history")}
              className="mt-10 w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 flex items-center justify-center gap-2 text-lg font-semibold shadow-lg shadow-emerald-500/30"
            >
              View History
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}