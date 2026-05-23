import React from "react";

import {
  Heart,
  Flame,
  ShieldAlert,
  Ghost,
  ThumbsUp,
} from "lucide-react";

export default function EmotionChart({ emotions }) {

  // Default Values
  const emotionData = [
    {
      label: "Joy",
      value: emotions?.joy || 0,
      icon: (
        <Heart className="w-5 h-5 text-emerald-400" />
      ),
      color: "bg-emerald-500",
    },

    {
      label: "Anger",
      value: emotions?.anger || 0,
      icon: (
        <Flame className="w-5 h-5 text-rose-400" />
      ),
      color: "bg-rose-500",
    },

    {
      label: "Fear",
      value: emotions?.fear || 0,
      icon: (
        <ShieldAlert className="w-5 h-5 text-purple-400" />
      ),
      color: "bg-purple-500",
    },

    {
      label: "Sadness",
      value: emotions?.sadness || 0,
      icon: (
        <Ghost className="w-5 h-5 text-blue-400" />
      ),
      color: "bg-blue-500",
    },

    {
      label: "Surprise",
      value: emotions?.surprise || 0,
      icon: (
        <ThumbsUp className="w-5 h-5 text-amber-400" />
      ),
      color: "bg-amber-500",
    },
  ];

  return (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

      {/* Title */}
      <div className="mb-6">
        <h2 className="text-2xl font-black text-white">
          Emotion Analysis
        </h2>

        <p className="text-slate-400 text-sm mt-1">
          AI-powered emotional intensity breakdown
        </p>
      </div>

      {/* Emotion Bars */}
      <div className="space-y-5">

        {emotionData.map((emotion) => (
          <div key={emotion.label}>

            {/* Header */}
            <div className="flex items-center justify-between mb-2">

              <div className="flex items-center gap-2">
                {emotion.icon}

                <span className="text-sm font-medium text-white">
                  {emotion.label}
                </span>
              </div>

              <span className="text-sm font-bold text-slate-300">
                {emotion.value}%
              </span>

            </div>

            {/* Progress Bar */}
            <div className="h-3 bg-white/10 rounded-full overflow-hidden">

              <div
                className={`${emotion.color} h-3 rounded-full transition-all duration-700`}
                style={{
                  width: `${emotion.value}%`,
                }}
              ></div>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}