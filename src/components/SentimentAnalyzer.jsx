import React, { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { analyzeText } from "../services/sentimentService";
import SentimentCard from "./SentimentCard";
import EmotionChart from "./EmotionChart";

export default function SentimentAnalyzer() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();

    if (!text.trim()) {
      alert("Please enter some text.");
      return;
    }

    setLoading(true);

    try {
      const response = await analyzeText(text);

      // Backend returns:
      // {
      //   success: true,
      //   data: { sentiment, confidence, emotions, keywords }
      // }

      setResult(response.data.data);

      alert("Analysis completed successfully.");

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
          "Sentiment analysis failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8">

      {/* Left */}
      <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

        <div className="mb-6">

          <div className="inline-flex items-center gap-2 bg-indigo-600/20 px-4 py-2 rounded-full text-indigo-300 mb-4">
            <Sparkles size={18} />
            Gemini AI Analysis
          </div>

          <h2 className="text-3xl font-bold text-white">
            Sentiment Analyzer
          </h2>

          <p className="text-gray-400 mt-2">
            Enter any text to analyze its emotional sentiment.
          </p>

        </div>

        <form onSubmit={handleAnalyze}>

          <textarea
            rows="10"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type your text here..."
            className="w-full rounded-2xl bg-slate-900 border border-slate-700 p-5 text-white resize-none"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 py-4 rounded-xl font-semibold flex justify-center items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Analyze Sentiment
              </>
            )}
          </button>

        </form>

      </div>

      {/* Right */}

      <div className="space-y-6">

        {result && (
          <>
            <SentimentCard result={result} />

            <EmotionChart emotions={result.emotions} />
          </>
        )}

      </div>

    </div>
  );
}