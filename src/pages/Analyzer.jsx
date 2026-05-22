import React, { useState } from 'react';
import { 
  Smile, Frown, Meh, AlertCircle, Sparkles, 
  TrendingUp, ThumbsUp, Heart, Flame, ShieldAlert, Ghost 
} from 'lucide-react';

function Analyzer() {
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Simulated AI Engine Logic
  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const lowerText = inputText.toLowerCase();
      let sentiment = 'Neutral';
      let confidence = 0.68;
      let emotions = { joy: 20, anger: 10, fear: 5, sadness: 10, surprise: 15 };
      let keywords = [];

      // Simple mock keyword & sentiment detection rules
      if (lowerText.includes('love') || lowerText.includes('great') || lowerText.includes('amazing') || lowerText.includes('good')) {
        sentiment = 'Positive';
        confidence = 0.92;
        emotions = { joy: 85, anger: 2, fear: 1, sadness: 2, surprise: 40 };
        keywords = ['love', 'great', 'amazing', 'good'].filter(w => lowerText.includes(w));
      } else if (lowerText.includes('hate') || lowerText.includes('terrible') || lowerText.includes('bad') || lowerText.includes('broken')) {
        sentiment = 'Negative';
        confidence = 0.88;
        emotions = { joy: 0, anger: 75, fear: 30, sadness: 50, surprise: 10 };
        keywords = ['hate', 'terrible', 'bad', 'broken'].filter(w => lowerText.includes(w));
      } else if (lowerText.includes('scared') || lowerText.includes('worry') || lowerText.includes('afraid')) {
        sentiment = 'Negative';
        confidence = 0.84;
        emotions = { joy: 5, anger: 15, fear: 80, sadness: 40, surprise: 25 };
        keywords = ['scared', 'worry', 'afraid'].filter(w => lowerText.includes(w));
      } else {
        // Fallback default keywords just to show functionality if none match
        keywords = inputText.split(' ').slice(0, 3).map(w => w.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,""));
      }

      setResult({ sentiment, confidence, emotions, keywords });
      setIsLoading(false);
    }, 1200);
  };

  // Helper to render highlighted text
  const renderHighlightedText = () => {
    if (!result || !result.keywords.length) return inputText;
    
    let highlighted = inputText;
    result.keywords.forEach(keyword => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'gi');
      highlighted = highlighted.replace(regex, `<mark class="bg-yellow-200 text-yellow-900 px-1 rounded font-medium">$1</mark>`);
    });

    return <div dangerouslySetInnerHTML={{ __html: highlighted }} className="text-gray-700 leading-relaxed whitespace-pre-wrap" />;
  };

  // UI styling mappings based on sentiment
  const sentimentStyles = {
    Positive: { color: 'text-emerald-600 bg-emerald-50 border-emerald-200', icon: <Smile className="w-8 h-8 text-emerald-600" /> },
    Negative: { color: 'text-rose-600 bg-rose-50 border-rose-200', icon: <Frown className="w-8 h-8 text-rose-600" /> },
    Neutral: { color: 'text-amber-600 bg-amber-50 border-amber-200', icon: <Meh className="w-8 h-8 text-amber-600" /> }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-sm font-semibold mb-3">
            <Sparkles className="w-4 h-4" /> AI Cognitive Suite
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
            Sentiment Analysis Engine
          </h1>
          <p className="mt-2 text-lg text-slate-600">
            Analyze text strings for emotional resonance, overall polarity, and vital linguistic drivers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-between">
            <form onSubmit={handleAnalyze} className="space-y-4 flex-1 flex flex-col">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Submit Text for Analysis
                </label>
                <textarea
                  rows={8}
                  className="w-full p-4 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-slate-800 placeholder-slate-400 text-sm transition-all"
                  placeholder="Type or paste customer feedback, reviews, or social commentary here... (Try using words like 'love', 'amazing', 'terrible', or 'scared' to trigger different metrics)"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading || !inputText.trim()}
                className={`w-full py-3 px-4 rounded-xl font-medium text-white shadow transition-all flex items-center justify-center gap-2 mt-auto
                  ${isLoading || !inputText.trim() 
                    ? 'bg-slate-300 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
                  }`}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing text...
                  </>
                ) : (
                  <>Analyze Sentiment</>
                )}
              </button>
            </form>
          </div>

          {/* Output / Results Section */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {!result && !isLoading ? (
              <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center bg-white/50 flex flex-col items-center justify-center min-h-[400px]">
                <div className="p-3 bg-slate-100 rounded-full mb-4">
                  <AlertCircle className="w-6 h-6 text-slate-400" />
                </div>
                <h3 className="text-sm font-semibold text-slate-700">No data generated yet</h3>
                <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                  Provide a text block on the left to activate the AI-powered metrics breakdown.
                </p>
              </div>
            ) : isLoading ? (
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 animate-pulse space-y-6 min-h-[400px] flex flex-col justify-center">
                <div className="h-8 bg-slate-200 rounded w-1/3"></div>
                <div className="space-y-3">
                  <div className="h-4 bg-slate-200 rounded"></div>
                  <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-16 bg-slate-200 rounded-xl"></div>
                  <div className="h-16 bg-slate-200 rounded-xl"></div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 bg-slate-200 rounded w-1/4"></div>
                  <div className="h-6 bg-slate-200 rounded"></div>
                  <div className="h-6 bg-slate-200 rounded"></div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
                
                {/* Score & Polar Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Sentiment Classification */}
                  <div className={`p-4 rounded-xl border flex items-center gap-4 ${sentimentStyles[result.sentiment].color}`}>
                    {sentimentStyles[result.sentiment].icon}
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider opacity-75">Classification</p>
                      <h3 className="text-xl font-black">{result.sentiment}</h3>
                    </div>
                  </div>

                  {/* Confidence Gauge */}
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-center gap-4">
                    <TrendingUp className="w-8 h-8 text-indigo-600" />
                    <div className="w-full">
                      <div className="flex justify-between items-baseline">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Confidence Score</p>
                        <span className="text-sm font-bold text-slate-700">{(result.confidence * 100).toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-slate-200 h-2 rounded-full mt-1.5 overflow-hidden">
                        <div 
                          className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Document Preview with Keyword Highlights */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    Highlighted Input (Key Drivers)
                  </h4>
                  <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-sm">
                    {renderHighlightedText()}
                  </div>
                </div>

                {/* Emotional Indicators Breakdown */}
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Emotional Profile Intensity
                  </h4>
                  <div className="space-y-3">
                    {[
                      { label: 'Joy', val: result.emotions.joy, color: 'bg-emerald-500', icon: <Heart className="w-4 h-4 text-emerald-500" /> },
                      { label: 'Anger', val: result.emotions.anger, color: 'bg-rose-500', icon: <Flame className="w-4 h-4 text-rose-500" /> },
                      { label: 'Fear', val: result.emotions.fear, color: 'bg-purple-500', icon: <ShieldAlert className="w-4 h-4 text-purple-500" /> },
                      { label: 'Sadness', val: result.emotions.sadness, color: 'bg-blue-500', icon: <Ghost className="w-4 h-4 text-blue-500" /> },
                      { label: 'Surprise', val: result.emotions.surprise, color: 'bg-amber-500', icon: <ThumbsUp className="w-4 h-4 text-amber-500" /> },
                    ].map((emotion) => (
                      <div key={emotion.label} className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 w-24 shrink-0">
                          {emotion.icon}
                          <span className="text-xs font-medium text-slate-700">{emotion.label}</span>
                        </div>
                        <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
                          <div 
                            className={`${emotion.color} h-2.5 rounded-full transition-all duration-500`}
                            style={{ width: `${emotion.val}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-500 w-8 text-right">{emotion.val}%</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Analyzer;