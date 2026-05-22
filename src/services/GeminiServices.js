import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export const analyzeSentiment = async (text) => {
  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const prompt = `
Analyze the sentiment of this text:

"${text}"

Return JSON format:

{
  "sentiment": "Positive",
  "confidence": 90,
  "message": "Short explanation",
  "emotions": {
    "joy": 70,
    "anger": 5,
    "fear": 5,
    "sadness": 10,
    "surprise": 10
  },
  "positiveKeywords": [],
  "negativeKeywords":[]
}
`;

    const result =
      await model.generateContent(prompt);

    const response =
      await result.response.text();

    const cleanedResponse = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(cleanedResponse);

  } catch (error) {
    console.log("Gemini Error:", error);

    return {
      sentiment: "Neutral",
      confidence: 50,
      message: "Gemini API failed",
      emotions: {
        joy: 20,
        anger: 20,
        fear: 20,
        sadness: 20,
        surprise: 20,
      },
      positiveKeywords: [],
      negativeKeywords:[],
    };
  }
};