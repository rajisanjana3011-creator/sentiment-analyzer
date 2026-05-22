const KeywordHighlighter = ({ text, keywords }) => {
  if (!text) return null;

  const highlightText = () => {
    let highlightedText = text;

    keywords.forEach((keyword) => {
      const regex = new RegExp(`(${keyword})`, "gi");

      highlightedText = highlightedText.replace(
        regex,
        `<span class="bg-yellow-400/30 text-yellow-300 px-1 rounded font-semibold">
          $1
        </span>`
      );
    });

    return highlightedText;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg mt-6">
      
      {/* Title */}
      <h2 className="text-2xl font-bold text-white mb-4">
        Sentiment Keywords
      </h2>

      {/* Keywords */}
      <div className="flex flex-wrap gap-3 mb-6">
        {keywords.map((keyword, index) => (
          <span
            key={index}
            className="bg-indigo-500/20 text-indigo-300 px-4 py-2 rounded-full text-sm font-medium"
          >
            {keyword}
          </span>
        ))}
      </div>

      {/* Highlighted Text */}
      <div className="bg-slate-800 rounded-2xl p-5 leading-8 text-slate-200">
        <p
          dangerouslySetInnerHTML={{
            __html: highlightText(),
          }}
        />
      </div>
    </div>
  );
};

export default KeywordHighlighter;