import React, { useState } from "react";
import { Sparkles,Loader2 } from "lucide-react";
import api from "../services/api";
import { analyzeSentiment } from "../services/GeminiServices";
import SentimentCard from "./SentimentCard";
import EmotionChart from "./EmotionChart";

export default function SentimentAnalyzer() {

  const [text, setText] = useState("");

  const [loading, setLoading] = useState(false);

  const [result, setResult] = useState(null);

  // Analyze Sentiment
  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      alert("Please enter text");
      return;
    }

    setLoading(true);

    try {

      // Gemini AI Result
      const aiResult = await analyzeSentiment(text);

      setResult(aiResult);

      // Save History
      await api.post("/history", {
        text,
        sentiment: aiResult.sentiment,
        confidence: aiResult.confidence,
        emotions: aiResult.emotions,
        createdAt: new Date().toLocaleString(),
      });

    } catch (error) {

      console.error(error);

      alert("Sentiment analysis failed");

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">

      {/* Left Side */}
      <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">

        {/* Header */}
        <div className="mb-6">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-4">

            <Sparkles className="w-4 h-4" />

            Gemini AI Analysis
          </div>

          <h2 className="text-3xl font-black text-white">
            Sentiment Analyzer
          </h2>

          <p className="text-slate-400 mt-2">
            Analyze customer reviews, comments,
            feedback, and emotional tone instantly.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleAnalyze}
          className="space-y-6"
        >

          {/* Textarea */}
          <textarea
            rows={10}
            placeholder="Type your text here..."
            value={text}
            onChange={(e) =>
              setText(e.target.value)
            }
            className="w-full rounded-3xl bg-white/5 border border-white/10 p-5 text-white placeholder:text-slate-500 outline-none focus:border-indigo-500 resize-none"
          />

          {/* Analyze Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-4 rounded-2xl font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2

              ${
                loading
                  ? "bg-slate-700 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-500/30"
              }
            `}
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

      {/* Right Side */}
      <div className="space-y-8">

        {/* Sentiment Result */}
        <SentimentCard result={result} />

        {/* Emotion Analysis */}
        <EmotionChart
          emotions={result?.emotions}
        />

      </div>

    </div>
  );
}