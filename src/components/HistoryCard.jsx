import {FaTrash,FaSmile,FaFrown,FaMeh,FaCalendarAlt} from "react-icons/fa";

const HistoryCard = ({ item, onDelete }) => {
  // Sentiment Styles
  const sentimentStyles = {
    Positive: {
      bg: "bg-green-500/10",
      text: "text-green-400",
      border: "border-green-500/20",
      icon: <FaSmile className="text-green-400" />,
    },

    Negative: {
      bg: "bg-red-500/10",
      text: "text-red-400",
      border: "border-red-500/20",
      icon: <FaFrown className="text-red-400" />,
    },

    Neutral: {
      bg: "bg-yellow-500/10",
      text: "text-yellow-400",
      border: "border-yellow-500/20",
      icon: <FaMeh className="text-yellow-400" />,
    },
  };

  const currentStyle =
    sentimentStyles[item.sentiment] ||
    sentimentStyles.Neutral;

  return (
    <div
      className={`rounded-3xl border p-6 shadow-lg transition duration-300 hover:scale-[1.02]
      ${currentStyle.bg}
      ${currentStyle.border}`}
    >
      
      {/* Top Section */}
      <div className="flex justify-between items-start gap-5">
        
        {/* Left */}
        <div className="flex-1">
          <div className="flex items-center gap-3">
            {currentStyle.icon}

            <span
              className={`font-semibold text-lg ${currentStyle.text}`}
            >
              {item.sentiment}
            </span>
          </div>

          {/* Text */}
          <p className="text-slate-200 mt-4 leading-relaxed">
            {item.text}
          </p>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(item.id)}
          className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-xl transition duration-300"
        >
          <FaTrash />
        </button>
      </div>

      {/* Bottom Section */}
      <div className="flex flex-wrap items-center justify-between gap-4 mt-6 border-t border-slate-700 pt-4">
        
        {/* Confidence */}
        <div>
          <p className="text-slate-400 text-sm">
            Confidence Score
          </p>

          <h3 className="text-white text-xl font-bold mt-1">
            {item.confidence}%
          </h3>
        </div>

        {/* Date */}
        <div className="flex items-center gap-2 text-slate-400">
          <FaCalendarAlt />

          <span>
            {item.date || "Recently Analysed"}
          </span>
        </div>
      </div>

      {/* Keywords */}
      {item.keywords && item.keywords.length > 0 && (
        <div className="flex flex-wrap gap-3 mt-5">
          {item.keywords.map((keyword, index) => (
            <span
              key={index}
              className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm"
            >
              {keyword}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryCard;