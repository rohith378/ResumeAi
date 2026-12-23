import { templateForNewResume } from "../models/template.js";
import { isPhoto, uploadProfilePhoto } from "../configs/imageKit.js";
import Resume from "../models/Resume.js";

export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;
    const newResume = await Resume.create({ userId, title, template: templateForNewResume(req.body.template) });
    return res.status(201).json({ message: "Resume created successfully", resume: newResume });
  } catch (error) {
    console.log("CREATE ERROR:", error.message);
    return res.status(400).json({ message: error.message });
  }
};

export const deleteResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;
    await Resume.findOneAndDelete({ userId, _id: resumeId });
    return res.status(200).json({ message: "Resume deleted successfully" });
  } catch (error) {
    console.log("DELETE ERROR:", error.message);
    return res.status(400).json({ message: error.message });
  }
};

export const getResumeById = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId } = req.params;
    const resume = await Resume.findOne({ userId, _id: resumeId });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    return res.status(200).json({ resume });
  } catch (error) {
    console.log("GET ERROR:", error.message);
    return res.status(400).json({ message: error.message });
  }
};

export const getPublicResumeById = async (req, res) => {
  try {
    const { resumeId } = req.params;
    const resume = await Resume.findOne({ public: true, _id: resumeId });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    return res.status(200).json({ resume });
  } catch (error) {
    console.log("PUBLIC GET ERROR:", error.message);
    return res.status(400).json({ message: error.message });
  }
};

const fields = ["title", "public", "template", "accent_color", "professional_summary", "skills", "experience", "education", "project", "languages", "availability", "certifications"];
const contactFields = ["full_name", "profession", "email", "phone", "linkedin", "website", "github", "location"];

export const updateResume = async (req, res) => {
  const { resumeId, resumeData, removeBackground } = req.body ?? {};
  if (typeof resumeId !== "string" || !/^[a-f\d]{24}$/i.test(resumeId)) {
    return res.status(400).json({ message: "A valid resume ID is required." });
  }
  let data;
  try {
    data = typeof resumeData === "string" ? JSON.parse(resumeData) : resumeData;
  } catch {
    return res.status(400).json({ message: "Invalid resume data." });
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return res.status(400).json({ message: "Resume data is required." });
  }
  if (req.file && !isPhoto(req.file)) {
    return res.status(400).json({ message: "Choose a JPEG, PNG or WebP photo." });
  }

  try {
    const resume = await Resume.findOne({ _id: resumeId, userId: req.userId });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    // Update only the supplied fields. Text edits must preserve the saved photo.
    for (const key of fields) {
      if (Object.hasOwn(data, key)) resume.set(key, data[key]);
    }
    for (const key of contactFields) {
      if (data.personal_info && Object.hasOwn(data.personal_info, key)) {
        resume.set("personal_info." + key, data.personal_info[key]);
      }
    }
    if (req.file) {
      const remove = ["yes", "true", true].includes(removeBackground);
      try {
        resume.set("personal_info.image", await uploadProfilePhoto(req.file, remove));
      } catch (error) {
        console.error("ImageKit upload failed", error.status ?? error.name);
        const message = remove
          ? "Photo processing failed. Retry or turn off Remove background."
          : "Photo upload failed. Retry or cancel the photo change to save your edits.";
        return res.status(502).json({ message });
      }
    }
    await resume.save();
    return res.json({ message: "Saved successfully", resume });
  } catch (error) {
    if (error.name === "ValidationError") return res.status(400).json({ message: "Check the resume fields and try again." });
    console.error("Resume save failed", error.name);
    return res.status(500).json({ message: "Could not save the resume. Please try again." });
  }
};
