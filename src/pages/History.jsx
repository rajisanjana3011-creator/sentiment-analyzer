import React, { useEffect, useState } from "react";
import api from "../services/api";
import {
  History as HistoryIcon,
  Trash2,
  Smile,
  Meh,
  Frown,
  CalendarDays,
  Sparkles,
} from "lucide-react";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch History
  const fetchHistory = async () => {
    try {
      const res = await api.get("/history");
      setHistory(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Delete One
  const deleteHistory = async (id) => {
    try {
      await api.delete(`/history/${id}`);

      setHistory((prev) =>
        prev.filter((item) => item._id !== id)
      );
    } catch (err) {
      console.error(err);
    }
  };

  // Clear All
  const clearAllHistory = async () => {
    try {
      await api.delete("/history");
      setHistory([]);
    } catch (err) {
      console.error(err);
    }
  };

  const badgeStyle = (sentiment) => {
    switch (sentiment) {
      case "Positive":
        return "bg-green-500/20 text-green-400";
      case "Negative":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-yellow-500/20 text-yellow-400";
    }
  };

  const icon = (sentiment) => {
    switch (sentiment) {
      case "Positive":
        return <Smile className="text-green-400 w-6 h-6" />;
      case "Negative":
        return <Frown className="text-red-400 w-6 h-6" />;
      default:
        return <Meh className="text-yellow-400 w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

      <div className="max-w-7xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex justify-between items-center mb-10">

          <div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/20 mb-4">

              <Sparkles className="w-4 h-4" />

              AI History

            </div>

            <h1 className="text-4xl font-bold">
              Sentiment History
            </h1>

            <p className="text-slate-400 mt-2">
              Total Analyses : {history.length}
            </p>

          </div>

          {history.length > 0 && (
            <button
              onClick={clearAllHistory}
              className="bg-red-600 hover:bg-red-700 px-5 py-3 rounded-xl flex items-center gap-2"
            >
              <Trash2 size={18} />
              Clear All
            </button>
          )}

        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex justify-center py-32">

            <div className="w-14 h-14 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>

          </div>
        ) : history.length === 0 ? (

          <div className="bg-slate-900 rounded-3xl p-16 text-center">

            <HistoryIcon className="mx-auto w-16 h-16 text-indigo-400 mb-5" />

            <h2 className="text-3xl font-bold">
              No History Found
            </h2>

            <p className="text-slate-400 mt-3">
              Analyze text to see your previous results.
            </p>

          </div>

        ) : (

          <div className="grid lg:grid-cols-2 gap-8">

            {history.map((item) => (

              <div
                key={item._id}
                className="bg-slate-900 rounded-3xl border border-slate-800 p-7 shadow-xl"
              >

                <div className="flex justify-between">

                  <div className="flex gap-4">

                    <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center">
                      {icon(item.sentiment.sentiment)}
                    </div>

                    <div>

                      <span
                        className={`px-4 py-1 rounded-full text-sm font-semibold ${badgeStyle(
                          item.sentiment.sentiment
                        )}`}
                      >
                        {item.sentiment.sentiment}
                      </span>

                      <div className="flex items-center gap-2 mt-3 text-slate-400 text-sm">

                        <CalendarDays size={15} />

                        {new Date(item.createdAt).toLocaleString()}

                      </div>

                    </div>

                  </div>

                  <button
                    onClick={() => deleteHistory(item._id)}
                    className="text-red-400 hover:text-red-500"
                  >
                    <Trash2 />
                  </button>

                </div>

                {/* Text */}

                <div className="mt-6">

                  <h3 className="font-semibold text-slate-300 mb-2">
                    Text
                  </h3>

                  <div className="bg-slate-800 rounded-xl p-4">
                    {item.sentiment.text}
                  </div>

                </div>

                {/* Confidence */}

                <div className="mt-6">

                  <div className="flex justify-between mb-2">

                    <span>Confidence</span>

                    <span>
                      {(item.sentiment.confidence * 100).toFixed(0)}%
                    </span>

                  </div>

                  <div className="bg-slate-700 rounded-full h-3">

                    <div
                      className="bg-indigo-500 h-3 rounded-full"
                      style={{
                        width: `${item.sentiment.confidence * 100}%`,
                      }}
                    ></div>

                  </div>

                </div>

                {/* Emotions */}

                <div className="mt-6">

                  <h3 className="font-semibold mb-3">
                    Emotions
                  </h3>

                  <div className="grid grid-cols-2 gap-3">

                    {Object.entries(
                      item.sentiment.emotions || {}
                    ).map(([emotion, value]) => (

                      <div
                        key={emotion}
                        className="bg-slate-800 rounded-xl p-3 flex justify-between"
                      >

                        <span>{emotion}</span>

                        <span>{value}</span>

                      </div>

                    ))}

                  </div>

                </div>

                {/* Keywords */}

                <div className="mt-6">

                  <h3 className="font-semibold mb-3">
                    Keywords
                  </h3>

                  <div className="flex flex-wrap gap-2">

                    {item.sentiment.keywords?.length > 0 ? (

                      item.sentiment.keywords.map((word, index) => (

                        <span
                          key={index}
                          className="px-3 py-1 bg-indigo-600 rounded-full text-sm"
                        >
                          {word}
                        </span>

                      ))

                    ) : (

                      <span className="text-slate-400">
                        No keywords
                      </span>

                    )}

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