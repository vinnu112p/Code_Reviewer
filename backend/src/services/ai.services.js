const { GoogleGenAI } = require("@google/genai");

// Initialize the Gemini AI with your API key from environment variables
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

module.exports = async function (prompt) {
  try {
    // Generate content using the latest API
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating AI response:", error);
    throw error;
  }
};
