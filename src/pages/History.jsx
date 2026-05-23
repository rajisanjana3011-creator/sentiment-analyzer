import React, {useEffect,useState,} from "react";
import api from "../services/api";
import {
  History as HistoryIcon,
  Trash2,
  Smile,
  Frown,
  Meh,
  CalendarDays,
  Sparkles,
} from "lucide-react";

export default function History() {

  const [history, setHistory] = useState([]);

  const [loading, setLoading] = useState(true);

  // Fetch History
  const fetchHistory = async () => {
    try {

      const response = await api.get("/history");

      setHistory(response.data.reverse());

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Delete Single History
  const deleteHistory = async (id) => {
    try {

      await api.delete(`/history/${id}`);

      setHistory(
        history.filter((item) => item.id !== id)
      );

    } catch (error) {
      console.error(error);
    }
  };

  // Clear All History
  const clearAllHistory = async () => {
    try {

      await Promise.all(
        history.map((item) =>
          api.delete(`/history/${item.id}`)
        )
      );

      setHistory([]);

    } catch (error) {
      console.error(error);
    }
  };

  // Sentiment Styles
  const sentimentStyles = {
    Positive: {
      icon: (
        <Smile className="w-6 h-6 text-emerald-400" />
      ),
      badge:
        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    },

    Negative: {
      icon: (
        <Frown className="w-6 h-6 text-rose-400" />
      ),
      badge:
        "bg-rose-500/10 text-rose-400 border border-rose-500/20",
    },

    Neutral: {
      icon: (
        <Meh className="w-6 h-6 text-amber-400" />
      ),
      badge:
        "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

     

      {/* Main */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-12">

          <div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm mb-5">

              <Sparkles className="w-4 h-4" />

              Sentiment History
            </div>

            <h1 className="text-5xl font-black tracking-tight">
              Analysis History
            </h1>

            <p className="mt-4 text-slate-400 text-lg">
              View all previously analyzed AI sentiment results.
            </p>

          </div>

          {/* Clear Button */}
          {history.length > 0 && (
            <button
              onClick={clearAllHistory}
              className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-rose-600 hover:bg-rose-700 transition-all duration-300 font-semibold shadow-lg shadow-rose-500/20"
            >
              <Trash2 className="w-5 h-5" />
              Clear All
            </button>
          )}

        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center py-32">

            <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

          </div>
        ) : history.length === 0 ? (

          /* Empty State */
          <div className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-16 text-center">

            <div className="w-24 h-24 rounded-full bg-indigo-500/10 flex items-center justify-center mx-auto mb-6">

              <HistoryIcon className="w-12 h-12 text-indigo-400" />

            </div>

            <h2 className="text-3xl font-black">
              No History Found
            </h2>

            <p className="text-slate-400 mt-4 max-w-md mx-auto">
              Analyze some text using Gemini AI and
              your sentiment history will appear here.
            </p>

          </div>

        ) : (

          /* History Cards */
          <div className="grid lg:grid-cols-2 gap-8">

            {history.map((item) => (
              <div
                key={item.id}
                className="bg-white/10 border border-white/10 backdrop-blur-2xl rounded-3xl p-7 shadow-2xl hover:border-indigo-500/30 transition-all duration-300"
              >

                {/* Top */}
                <div className="flex items-start justify-between gap-4">

                  <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-black/10 flex items-center justify-center">

                      {
                        sentimentStyles[item.sentiment]
                          ?.icon
                      }

                    </div>

                    <div>

                      <span
                        className={`px-4 py-1 rounded-full text-xs font-bold tracking-wide

                          ${
                            sentimentStyles[
                              item.sentiment
                            ]?.badge
                          }
                        `}
                      >
                        {item.sentiment}
                      </span>

                      <div className="flex items-center gap-2 text-slate-400 text-sm mt-3">

                        <CalendarDays className="w-4 h-4" />

                        {item.createdAt ||
                          item.date}

                      </div>

                    </div>

                  </div>

                  {/* Delete */}
                  <button
                    onClick={() =>
                      deleteHistory(item.id)
                    }
                    className="w-11 h-11 rounded-2xl bg-rose-500/10 hover:bg-rose-500/20 flex items-center justify-center transition"
                  >

                    <Trash2 className="w-5 h-5 text-rose-400" />

                  </button>

                </div>

                {/* Text */}
                <div className="mt-7">

                  <h3 className="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-3">
                    Analyzed Text
                  </h3>

                  <p className="text-slate-300 leading-relaxed bg-white/5 border border-white/10 rounded-2xl p-5">
                    {item.text}
                  </p>

                </div>

                {/* Confidence */}
                <div className="mt-7">

                  <div className="flex items-center justify-between mb-3">

                    <span className="text-sm font-semibold text-slate-300">
                      Confidence Score
                    </span>

                    <span className="font-black text-white">
                      {(
                        item.confidence * 100
                      ).toFixed(0)}
                      %
                    </span>

                  </div>

                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">

                    <div
                      className="h-3 bg-indigo-500 rounded-full"
                      style={{
                        width: `${
                          item.confidence * 100
                        }%`,
                      }}
                    ></div>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}