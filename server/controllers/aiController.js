import { templateForNewResume } from "../models/template.js";
import ai from "../configs/ai.js";
import Resume from "../models/Resume.js";

// POST: /api/ai/enhance-pro-sum
export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;
    if (!userContent) return res.status(400).json({ message: "Missing required fields" });

    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are an expert resume writer. Enhance the professional summary to be compelling and ATS-friendly in 1-2 sentences. Return only the text." },
        { role: "user", content: userContent },
      ],
    });

    return res.status(200).json({ enhancedContent: response.choices[0].message.content });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// POST: /api/ai/enhance-job-desc
export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;
    if (!userContent) return res.status(400).json({ message: "Missing required fields" });

    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are an expert resume writer. Enhance the job description to highlight key responsibilities and achievements in 1-2 sentences using action verbs. Return only the text." },
        { role: "user", content: userContent },
      ],
    });

    return res.status(200).json({ enhancedContent: response.choices[0].message.content });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

// POST: /api/ai/upload-resume
export const uploadResume = async (req, res) => {
  try {
    const { title, resumeText } = req.body;
    const userId = req.userId;

    if (!title || !resumeText) return res.status(400).json({ message: "Missing required fields" });

    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are an expert AI agent to extract data from resumes. Always respond with valid JSON only, no markdown, no code blocks." },
        { role: "user", content: `Extract data from this resume and return ONLY a valid JSON object:\n\n${resumeText}\n\nKeep every project bullet on its own line. Store technologies in type, demo URLs in link, and preserve each labelled skill group as a string in skills. Use YYYY-MM for job dates and YYYY-MM-DD for graduation dates. Do not invent missing values. Return this exact JSON structure:\n{"professional_summary":"","skills":[],"languages":"","availability":"","certifications":"","personal_info":{"github":"","full_name":"","profession":"","email":"","phone":"","linkedin":"","website":"","location":""},"experience":[{"company":"","position":"","start_date":"","end_date":"","description":"","is_current":false}],"project":[{"name":"","type":"","link":"","description":""}],"education":[{"institution":"","degree":"","field":"","graduation_date":"","gpa":""}]}` },
      ],
    });

    let extractedData = response.choices[0].message.content;
    extractedData = extractedData.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const parsedData = JSON.parse(extractedData);
    const { personal_info, skills, professional_summary, education, experience, project, languages, availability, certifications } = parsedData;
    const newResume = await Resume.create({
      userId, title, public: false, template: templateForNewResume(req.body.template),
      personal_info: { ...personal_info, image: "" }, skills, professional_summary,
      education, experience, project, languages, availability, certifications,
    });

    return res.status(201).json({ resumeId: newResume._id });
  } catch (error) {
    if (error?.status === 429) return res.status(429).json({ message: "AI service is busy, please try again in a moment." });
    return res.status(400).json({ message: error.message });
  }
};
