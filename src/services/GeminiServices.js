import { GoogleGenerativeAI } from "@google/generative-ai";

// Gemini API Key
const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

// Gemini Model
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

// Analyze Sentiment
export const analyzeSentiment = async (text) => {
  try {

    // Prompt
    const prompt = `
You are an AI sentiment analyzer.

Analyze the following text and return ONLY valid JSON.

Text:
"${text}"

Return format:
{
  "sentiment": "Positive | Negative | Neutral",
  "confidence": 0.95,
  "emotions": {
    "joy": 80,
    "anger": 10,
    "fear": 5,
    "sadness": 5,
    "surprise": 40
  }
}
`;

    // Gemini Response
    const result = await model.generateContent(
      prompt
    );

    const response =
      await result.response.text();

    // Clean JSON
    const cleanedResponse = response
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // Convert JSON String → Object
    const parsedData = JSON.parse(
      cleanedResponse
    );

    return parsedData;

  } catch (error) {

    console.error(
      "Gemini AI Error:",
      error
    );

    // Fallback Result
    return {
      sentiment: "Neutral",

      confidence: 0.50,

      emotions: {
        joy: 20,
        anger: 20,
        fear: 20,
        sadness: 20,
        surprise: 20,
      },
    };
  }
};