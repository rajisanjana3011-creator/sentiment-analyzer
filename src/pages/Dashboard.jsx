import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleStartAnalyzing = () => {
    navigate("/analyzer");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-2xl p-8 max-w-xl w-full text-center">
        
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          AI Sentiment Analyzer
        </h1>

        <p className="text-gray-600 mb-6">
          Analyze emotions, feedback, reviews, and messages using Gemini AI.
        </p>

        <button
          onClick={handleStartAnalyzing}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all"
        >
          Start Analyzing
        </button>
      </div>
    </div>
  );
};

export default Dashboard;