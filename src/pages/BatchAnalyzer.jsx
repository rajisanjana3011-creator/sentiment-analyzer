import BatchAnalysisPanel from "../components/BatchAnalysisPanel";

const BatchAnalyzer = () => {
  return (
    <div className="min-h-screen bg-slate-950 px-5 py-10">
      
      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Batch Sentiment Analyzer
        </h1>

        <p className="text-slate-400 mt-4 text-lg">
          Analyse multiple reviews, feedback messages,
          or social media posts together using AI-powered
          sentiment detection.
        </p>
      </div>

      {/* Batch Panel */}
      <div className="max-w-7xl mx-auto">
        <BatchAnalysisPanel />
      </div>
    </div>
  );
};

export default BatchAnalyzer;