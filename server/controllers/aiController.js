import Resume from "../models/Resume.js";
import ai from "../config/ai.js";

// ==============================
// ENHANCE PROFESSIONAL SUMMARY
// ==============================
export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const model = ai.getGenerativeModel({ model: process.env.GEMINI_AI_MODEL || "gemini-1.5-flash-latest" });
    const response = await model.generateContent(`You are an expert in resume writing.
Enhance the following professional summary in 3-4 sentences, make it ATS-friendly:

${userContent}`);

    return res.status(200).json({
      enhancedContent: response.response.text()
    });

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// ==============================
// ENHANCE JOB DESCRIPTION
// ==============================
export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;

    if (!userContent) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const model = ai.getGenerativeModel({ model: process.env.GEMINI_AI_MODEL || "gemini-1.5-flash-latest" });
    const response = await model.generateContent(`You are an expert in resume writing.
Enhance the following job description in 3-4 sentences with action verbs and measurable results:

${userContent}`);

    return res.status(200).json({
      enhancedContent: response.response.text()
    });

  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// ==============================
// UPLOAD RESUME (FIXED)
// ==============================
export const uploadResume = async (req, res) => {
  try {
    console.log("=== POST /api/ai/upload-resume ===");
    const { content, title } = req.body;
    console.log("Incoming body:", { title, contentLength: content?.length || 0 });

    const userId = req.userId;
    console.log("User ID:", userId);

    if (!content) {
      console.error("No content provided");
      return res.status(400).json({ message: "Missing resume content" });
    }

    console.log("Creating Gemini model...");
    const model = ai.getGenerativeModel({ model: process.env.GEMINI_AI_MODEL || "gemini-1.5-flash-latest" });
    
    const prompt = `You are an expert AI to extract structured data from resumes.

Extract data from this resume:

${content}

Return ONLY valid JSON (no markdown, no extra text):

{"professional_summary": "", "skills": [], "professional_info": {"full_name": "", "email": "", "phone": "", "location": "", "linkedin": ""}, "experience": [], "projects": [], "education": []}`;

    console.log("Calling Gemini API...");
    const response = await model.generateContent(prompt);
    let text = response.response.text();
    
    console.log("AI RAW RESPONSE (first 200 chars):", text.substring(0, 200));

    // ✅ Clean markdown
    text = text
      .replace(/```json|```/g, "")
      .replace(/^[^{]*/, "")
      .replace(/[^}]*$/, "")
      .trim();

    console.log("Cleaned response (first 200 chars):", text.substring(0, 200));

    let parsedData;
    try {
      parsedData = JSON.parse(text);
      console.log("Successfully parsed JSON");
    } catch (err) {
      console.error("JSON PARSE ERROR:", err.message);
      console.error("Failed text:", text);
      return res.status(400).json({
        message: "Failed to parse AI response as JSON: " + err.message
      });
    }

    console.log("Creating resume in database...");
    const newResume = await Resume.create({
      userId,
      title: title || "Uploaded Resume",
      content,
      ...parsedData
    });

    console.log("Resume created successfully:", newResume._id);
    return res.json({
      resumeId: newResume._id
    });

  } catch (error) {
    console.error("=== FULL ERROR ===");
    console.error("Error type:", error.constructor.name);
    console.error("Error message:", error.message);
    console.error("Error stack:", error.stack);
    return res.status(400).json({
      message: error.message || "An error occurred while uploading resume"
    });
  }
};