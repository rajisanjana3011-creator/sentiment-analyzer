import React, { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import api from "../services/api";
import SentimentCard from "./SentimentCard";
import EmotionChart from "./EmotionChart";

export default function SentimentAnalyzer() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      setError("Please enter text to analyze.");
      setResult(null);
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      // Send text to backend
      const response = await api.post("/sentiment/analyze", {
        text: text.trim(),
      });

      // Backend response:
      // {
      //   success: true,
      //   data: {
      //      sentiment,
      //      confidence,
      //      emotions,
      //      keywords
      //   }
      // }

      const analysisResult = response.data.data;

      // Directly show result
      setResult(analysisResult);

    } catch (error) {
      console.error("Analysis Error:", error);

      setError(
        error.response?.data?.message ||
        "Unable to analyze the text. Please try again."
      );

      setResult(null);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">

      {/* LEFT - INPUT */}
      <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">

        <div className="mb-6">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-4">
            <Sparkles className="w-4 h-4" />
            Gemini AI Analysis
          </div>

          <h2 className="text-3xl font-black text-white">
            Analyze Text
          </h2>

          <p className="text-slate-400 mt-2">
            Enter your text and analyze its sentiment instantly.
          </p>

        </div>

        <form onSubmit={handleAnalyze} className="space-y-6">

          {/* TEXT */}
          <textarea
            rows={10}
            placeholder="Enter your sentence here..."
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setError("");
            }}
            className="w-full rounded-3xl bg-white/5 border border-white/10 p-5 text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 resize-none"
          />

          {/* ERROR */}
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
              <p className="text-red-400 text-sm">
                {error}
              </p>
            </div>
          )}

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 transition-all duration-300 ${
              loading
                ? "bg-slate-700 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/30"
            }`}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Analyze Sentiment
              </>
            )}
          </button>

        </form>
      </div>

      {/* RIGHT - RESULT */}
      <div className="space-y-8">

        <SentimentCard result={result} />

        <EmotionChart
          emotions={result?.emotions}
        />

      </div>

    </div>
  );
}