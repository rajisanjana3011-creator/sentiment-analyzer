import { useState } from "react";
import toast from "react-hot-toast";
import {
  FaPaste,
  FaTrash,
  FaChartBar,
} from "react-icons/fa";

const BatchAnalysisPanel = () => {
  const [texts, setTexts] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  
  const analyzeBatch = async () => {
    if (!texts.trim()) {
      toast.error("Please enter multiple text inputs");
      return;
    }

    setLoading(true);

    const entries = texts
      .split("\n")
      .filter((text) => text.trim() !== "");

    // Simulated AI Results
    const analysedResults = entries.map((text, index) => {
      const sentiments = ["Positive", "Negative", "Neutral"];

      const randomSentiment =
        sentiments[Math.floor(Math.random() * 3)];

      const confidence =
        Math.floor(Math.random() * 30) + 70;

      return {
        id: index + 1,
        text,
        sentiment: randomSentiment,
        confidence,
      };
    });

    setTimeout(() => {
      setResults(analysedResults);
      setLoading(false);

      toast.success("Batch Analysis Completed");
    }, 1500);
  };

  // Clear Inputs
  const handleClear = () => {
    setTexts("");
    setResults([]);
  };

  // Summary Calculations
  const positiveCount = results.filter(
    (item) => item.sentiment === "Positive"
  ).length;

  const negativeCount = results.filter(
    (item) => item.sentiment === "Negative"
  ).length;

  const neutralCount = results.filter(
    (item) => item.sentiment === "Neutral"
  ).length;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl">
      
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <FaChartBar className="text-indigo-400 text-3xl" />

        <div>
          <h2 className="text-3xl font-bold text-white">
            Batch Sentiment Analysis
          </h2>

          <p className="text-slate-400 mt-1">
            Analyse multiple text inputs together
          </p>
        </div>
      </div>

      {/* Textarea */}
      <textarea
        rows="10"
        placeholder="Paste multiple reviews or sentences here...
(One sentence per line)"
        value={texts}
        onChange={(e) => setTexts(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 text-white outline-none focus:border-indigo-500 resize-none"
      />

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 mt-5">
        <button
          onClick={analyzeBatch}
          disabled={loading}
          className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-xl text-white font-semibold transition duration-300"
        >
          <FaPaste />

          {loading ? "Analysing..." : "Analyse Batch"}
        </button>

        <button
          onClick={handleClear}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl text-white font-semibold transition duration-300"
        >
          <FaTrash />
          Clear
        </button>
      </div>

      {/* Summary */}
      {results.length > 0 && (
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          
          {/* Positive */}
          <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-5">
            <h3 className="text-green-400 text-lg font-semibold">
              Positive
            </h3>

            <p className="text-4xl font-bold text-white mt-2">
              {positiveCount}
            </p>
          </div>

          {/* Negative */}
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5">
            <h3 className="text-red-400 text-lg font-semibold">
              Negative
            </h3>

            <p className="text-4xl font-bold text-white mt-2">
              {negativeCount}
            </p>
          </div>

          {/* Neutral */}
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-5">
            <h3 className="text-yellow-400 text-lg font-semibold">
              Neutral
            </h3>

            <p className="text-4xl font-bold text-white mt-2">
              {neutralCount}
            </p>
          </div>
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="mt-10 space-y-5">
          <h2 className="text-2xl font-bold text-white">
            Batch Results
          </h2>

          {results.map((item) => (
            <div
              key={item.id}
              className="bg-slate-800 border border-slate-700 rounded-2xl p-5"
            >
              <p className="text-slate-200 leading-relaxed">
                {item.text}
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-4">
                <span
                  className={`px-4 py-2 rounded-full text-sm font-semibold
                  ${
                    item.sentiment === "Positive"
                      ? "bg-green-500/20 text-green-400"
                      : item.sentiment === "Negative"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {item.sentiment}
                </span>

                <span className="text-slate-400">
                  Confidence: {item.confidence}%
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BatchAnalysisPanel;