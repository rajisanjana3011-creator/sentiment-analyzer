import React from "react";
import SentimentAnalyzer from "../components/SentimentAnalyzer";
import { Sparkle, Loader2, BrainCircuit } from "lucide-react";

export default function Analyzer() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

      

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="mb-12 text-center">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-6">

            <Sparkle className="w-4 h-4" />

            Gemini AI Powered
          </div>

          <div className="flex items-center justify-center gap-4 mb-4">

            <div className="w-16 h-16 rounded-3xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">

              <BrainCircuit className="w-9 h-9 text-white" />

            </div>

          </div>

          <h1 className="text-5xl font-black tracking-tight">
            AI Sentiment Analyzer
          </h1>

          <p className="mt-5 text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Analyze emotional tone, customer feedback,
            reviews, comments, and social media text
            using advanced Gemini AI sentiment detection.
          </p>

        </div>

        {/* Analyzer Component */}
        <SentimentAnalyzer />

      </div>
    </div>
  );
}