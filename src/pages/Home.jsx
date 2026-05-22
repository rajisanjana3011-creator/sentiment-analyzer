import { Link } from "react-router-dom";
import {FaBrain,FaChartPie,FaSmile,FaHistory} from "react-icons/fa";

const Home = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              AI Powered
              <span className="text-indigo-400"> Sentiment </span>
              Analyzer
            </h1>

            <p className="mt-6 text-slate-300 text-lg leading-relaxed">
              Analyse emotions, detect sentiment, and understand
              user opinions instantly using AI. Paste reviews,
              feedback, tweets, or any text to discover emotional
              insights with beautiful visual analytics.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/analyzer"
                className="bg-indigo-500 hover:bg-indigo-600 px-6 py-3 rounded-xl font-semibold transition duration-300"
              >
                Start Analysing
              </Link>

              <Link
                to="/signup"
                className="border border-indigo-400 hover:bg-indigo-500 px-6 py-3 rounded-xl font-semibold transition duration-300"
              >
                Create Account
              </Link>
            </div>
          </div>

          {/* Right Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <FaBrain className="text-indigo-400 text-4xl" />
              <h2 className="text-2xl font-bold">
                Live Sentiment Preview
              </h2>
            </div>

            <div className="bg-slate-800 rounded-2xl p-5 space-y-5">
              <div>
                <p className="text-slate-400 text-sm">
                  Input Text
                </p>

                <p className="mt-2 text-slate-200">
                  “This product is absolutely amazing and
                  exceeded my expectations.”
                </p>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-green-400 font-semibold">
                  Positive
                </span>

                <span className="text-indigo-300">
                  96% Confidence
                </span>
              </div>

              <div>
                <p className="text-slate-400 text-sm mb-2">
                  Detected Emotions
                </p>

                <div className="flex flex-wrap gap-3">
                  <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm">
                    Joy
                  </span>

                  <span className="bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full text-sm">
                    Surprise
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-slate-900 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">
              Powerful Features
            </h2>

            <p className="text-slate-400 mt-4 text-lg">
              Everything you need for AI sentiment analysis
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-slate-800 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-lg">
              <FaSmile className="text-yellow-400 text-5xl mb-5" />

              <h3 className="text-2xl font-semibold mb-4">
                Emotion Detection
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Detect emotions like joy, sadness, anger,
                fear, and surprise with AI-generated insights.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-slate-800 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-lg">
              <FaChartPie className="text-indigo-400 text-5xl mb-5" />

              <h3 className="text-2xl font-semibold mb-4">
                Visual Analytics
              </h3>

              <p className="text-slate-400 leading-relaxed">
                View sentiment breakdowns and emotion
                distributions using interactive charts.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-slate-800 rounded-3xl p-8 hover:scale-105 transition duration-300 shadow-lg">
              <FaHistory className="text-pink-400 text-5xl mb-5" />

              <h3 className="text-2xl font-semibold mb-4">
                Analysis History
              </h3>

              <p className="text-slate-400 leading-relaxed">
                Save previous analyses and revisit sentiment
                trends anytime using local storage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 shadow-2xl">
          
          <h2 className="text-4xl font-bold">
            Ready to Explore AI Sentiment?
          </h2>

          <p className="mt-5 text-lg text-slate-200">
            Start analysing customer feedback, social posts,
            reviews, and conversations instantly.
          </p>

         
        </div>
      </section>
    </div>
  );
};

export default Home;