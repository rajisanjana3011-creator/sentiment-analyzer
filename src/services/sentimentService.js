import API from "./api";

// Analyze Text
export const analyzeText = async (text) => {
  return await API.post("/sentiment/analyze", {
    text,
  });
};

// Batch Analysis
export const batchAnalyze = async (texts) => {
  return await API.post("/sentiment/batch", {
    texts,
  });
};

// Get Analysis by ID
export const getSentimentById = async (id) => {
  return await API.get(`/sentiment/${id}`);
};

// Delete Analysis
export const deleteSentiment = async (id) => {
  return await API.delete(`/sentiment/${id}`);
};