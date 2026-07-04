import { GoogleGenerativeAI } from "@google/generative-ai";

let ai = null;

// Lazy initialization
function initializeAI() {
  if (ai) return ai;
  
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    console.error("[ERROR] GEMINI_API_KEY is not set in environment variables");
    throw new Error("GEMINI_API_KEY is required");
  }
  
  console.log("[AI CONFIG] GEMINI_API_KEY loaded:", apiKey.substring(0, 10) + "...");
  
  ai = new GoogleGenerativeAI({
    apiKey: apiKey
  });
  
  return ai;
}

export default {
  getGenerativeModel: (config) => {
    const instance = initializeAI();
    return instance.getGenerativeModel(config);
  }
};