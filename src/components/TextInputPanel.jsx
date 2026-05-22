import { useState } from "react";

function TextInputPanel({ onAnalyze }) {
  const [text, setText] = useState("");

  const wordCount = text.trim()
    ? text.trim().split(/\s+/).length
    : 0;

  const handleAnalyze = () => {
    if (!text.trim()) {
      alert("Please enter some text");
      return;
    }

    handleAnalyze(text);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full">

      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        Enter Text
      </h2>

      <textarea
        rows="8"
        value={text}
        placeholder="Type or paste your text here..."
        onChange={(e) => {
          const inputText = e.target.value;

          const words = inputText.trim().split(/\s+/);

          if (words.length <= 500) {
            setText(inputText);
          }
        }}
        className="w-full border border-gray-300 rounded-lg p-4 outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="flex justify-between items-center mt-3">
        <p className="text-gray-600 text-sm">
          {wordCount} / 500 words
        </p>

        <button
          onClick={onAnalyze}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Analyze
        </button>
      </div>

    </div>
  );
}

export default TextInputPanel;