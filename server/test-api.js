import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenerativeAI } from "@google/generative-ai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env
dotenv.config({ path: path.join(__dirname, ".env") });

console.log("GEMINI_API_KEY:", process.env.GEMINI_API_KEY);
console.log("GEMINI_AI_MODEL:", process.env.GEMINI_AI_MODEL);

try {
  const ai = new GoogleGenerativeAI({
    apiKey: process.env.GEMINI_API_KEY
  });
  
  console.log("✅ AI initialized successfully");
  
  const model = ai.getGenerativeModel({ 
    model: process.env.GEMINI_AI_MODEL || "gemini-1.5-flash-latest"
  });
  
  console.log("✅ Model created successfully");
  
  // Test with a simple prompt
  const response = await model.generateContent("Hello, what is 2+2?");
  const text = response.response.text();
  
  console.log("✅ API call successful!");
  console.log("Response:", text.substring(0, 100));
  
} catch (error) {
  console.error("❌ Error:", error.message);
  console.error("Full error:", error);
}
