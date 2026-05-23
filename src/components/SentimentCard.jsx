import React from "react";

import {
  Smile,
  Frown,
  Meh,
  TrendingUp,
} from "lucide-react";

export default function SentimentCard({ result }) {

  // No Result
  if (!result) {
    return (
      <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl flex flex-col items-center justify-center text-center min-h-[300px]">

        <div className="w-20 h-20 rounded-full bg-indigo-500/10 flex items-center justify-center mb-5">

          <TrendingUp className="w-10 h-10 text-indigo-400" />

        </div>

        <h2 className="text-2xl font-black text-white">
          No Analysis Yet
        </h2>

        <p className="text-slate-400 mt-3 max-w-sm">
          Enter text and run AI sentiment analysis
          to view emotional insights and confidence.
        </p>

      </div>
    );
  }

  // Sentiment Styles
  const sentimentStyles = {
    Positive: {
      bg:
        "bg-emerald-500/10 border-emerald-500/20",
      text: "text-emerald-400",
      icon: (
        <Smile className="w-10 h-10 text-emerald-400" />
      ),
    },

    Negative: {
      bg:
        "bg-rose-500/10 border-rose-500/20",
      text: "text-rose-400",
      icon: (
        <Frown className="w-10 h-10 text-rose-400" />
      ),
    },

    Neutral: {
      bg:
        "bg-amber-500/10 border-amber-500/20",
      text: "text-amber-400",
      icon: (
        <Meh className="w-10 h-10 text-amber-400" />
      ),
    },
  };

  const currentStyle =
    sentimentStyles[result.sentiment];

  return (
    <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-8 shadow-2xl">

      {/* Header */}
      <div className="mb-8">

        <h2 className="text-3xl font-black text-white">
          AI Sentiment Result
        </h2>

        <p className="text-slate-400 mt-2">
          Gemini AI emotional polarity detection
        </p>

      </div>

      {/* Sentiment Card */}
      <div
        className={`rounded-3xl border p-6 flex items-center gap-5 ${currentStyle.bg}`}
      >

        {/* Icon */}
        <div className="w-20 h-20 rounded-3xl bg-black/10 flex items-center justify-center">

          {currentStyle.icon}

        </div>

        {/* Details */}
        <div>

          <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
            Sentiment Classification
          </p>

          <h3
            className={`text-4xl font-black mt-2 ${currentStyle.text}`}
          >
            {result.sentiment}
          </h3>

        </div>

      </div>

      {/* Confidence Score */}
      <div className="mt-8">

        <div className="flex items-center justify-between mb-3">

          <div className="flex items-center gap-2">

            <TrendingUp className="w-5 h-5 text-indigo-400" />

            <span className="font-semibold text-white">
              Confidence Score
            </span>

          </div>

          <span className="text-lg font-black text-white">

            {(
              result.confidence * 100
            ).toFixed(0)}
            %

          </span>

        </div>

        {/* Progress */}
        <div className="h-4 bg-white/10 rounded-full overflow-hidden">

          <div
            className="h-4 bg-indigo-500 rounded-full transition-all duration-700"
            style={{
              width: `${
                result.confidence * 100
              }%`,
            }}
          ></div>

        </div>

      </div>

      {/* Summary */}
      <div className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-5">

        <h4 className="text-lg font-bold text-white mb-2">
          AI Summary
        </h4>

        <p className="text-slate-300 leading-relaxed">

          The analyzed text shows a
          <span
            className={`font-bold ${currentStyle.text}`}
          >
            {" "} {result.sentiment} {" "}
          </span>
          emotional tone with a confidence level of
          <span className="text-indigo-400 font-bold">
            {" "}
            {(
              result.confidence * 100
            ).toFixed(0)}
            %
          </span>.

        </p>

      </div>

    </div>
  );
}