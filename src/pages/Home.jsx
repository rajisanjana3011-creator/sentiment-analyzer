import React from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, BrainCircuit, BarChart3 } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white overflow-hidden">
      
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-500/30 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500/20 blur-3xl rounded-full"></div>

      <div className="relative z-10 px-6 py-10">
        
      
        {/* Hero Section */}
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 items-center min-h-[85vh]">
          
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-md text-sm text-indigo-200 mb-6">
              <Sparkles className="w-4 h-4" />
              Gemini AI Powered Analytics
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tight">
              Understand
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-400">
                {" "}Human Emotion
              </span>
            </h1>

            <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
              Analyze sentiment, emotional tone, confidence score,
              and AI-driven insights from customer feedback,
              reviews, and social media conversations.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/signup")}
                className="px-7 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 transition text-lg font-semibold shadow-2xl shadow-indigo-500/40"
              >
                Start Analyzing
              </button>

              <button
                onClick={() => navigate("/signup")}
                className="px-7 py-4 rounded-2xl border border-white/20 hover:bg-white/10 transition text-lg font-semibold"
              >
              Create Account
              </button>
            </div>
          </div>

          {/* Right UI Card */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl">
              
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-slate-300 text-sm">
                    AI Sentiment Score
                  </p>

                  <h2 className="text-4xl font-black mt-1">
                    Positive
                  </h2>
                </div>

                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center">
                  <BrainCircuit className="w-8 h-8 text-emerald-400" />
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-5">

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Joy</span>
                    <span>92%</span>
                  </div>

                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-3 bg-emerald-400 w-[92%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Confidence</span>
                    <span>88%</span>
                  </div>

                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-3 bg-indigo-400 w-[88%] rounded-full"></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Anger</span>
                    <span>12%</span>
                  </div>

                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-3 bg-rose-400 w-[12%] rounded-full"></div>
                  </div>
                </div>

              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-10">
                
                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <BarChart3 className="w-5 h-5 text-indigo-400 mb-3" />

                  <h3 className="text-2xl font-black">95%</h3>

                  <p className="text-xs text-slate-400 mt-1">
                    Accuracy
                  </p>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <Sparkles className="w-5 h-5 text-pink-400 mb-3" />

                  <h3 className="text-2xl font-black">AI</h3>

                  <p className="text-xs text-slate-400 mt-1">
                    Powered
                  </p>
                </div>

                <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                  <BrainCircuit className="w-5 h-5 text-emerald-400 mb-3" />

                  <h3 className="text-2xl font-black">24/7</h3>

                  <p className="text-xs text-slate-400 mt-1">
                    Analysis
                  </p>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}