import React from "react";

const SentimentResultCard = ({ result }) => {
  if (!result) return null;

  const getColor = () => {
    switch (result.sentiment) {
      case "Positive":
        return "text-green-500";
      case "Negative":
        return "text-red-500";
      default:
        return "text-yellow-500";
    }
  };

  const getBg = () => {
    switch (result.sentiment) {
      case "Positive":
        return "bg-green-100 border-green-400";
      case "Negative":
        return "bg-red-100 border-red-400";
      default:
        return "bg-yellow-100 border-yellow-400";
    }
  };

  return (
    <div
      className={`mt-6 p-6 rounded-2xl border shadow-md ${getBg()}`}
    >
      <h2 className="text-2xl font-bold mb-4 text-center">
        Analysis Result
      </h2>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="font-semibold">Sentiment:</span>
          <span className={`font-bold text-lg ${getColor()}`}>
            {result.sentiment}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-semibold">Confidence Score:</span>
          <span className="font-medium">
            {result.confidence}%
          </span>
        </div>

        <div>
          <span className="font-semibold">Emotions:</span>

          <div className="flex flex-wrap gap-2 mt-2">
            {result?.emotions?.length> 0 ? (
              result.emotions.map((emotion, index) => (
              <p key={index}>{emotion}</p>
            ))
          ) : (
            <p>No emotions found</p>
          )}
          </div>
        </div>

        <div>
          <span className="font-semibold">Keywords:</span>

          <div className="flex flex-wrap gap-2 mt-2">
            {result.keywords?.map((word, index) => (
              <span
                key={index}
                className="bg-black text-white px-3 py-1 rounded-full text-sm"
              >
                #{word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SentimentResultCard;