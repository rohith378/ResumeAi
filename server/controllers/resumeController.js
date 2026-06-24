import imageKit from "../configs/imageKit.js";
import Resume from "../models/Resume.js";
import fs from "fs";

export const createResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { title } = req.body;
    const newResume = await Resume.create({ userId, title });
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

export const updateResume = async (req, res) => {
  try {
    const userId = req.userId;
    const { resumeId, resumeData, removeBackground } = req.body;
    const image = req.file;

    console.log("UPDATE - resumeId:", resumeId);
    console.log("UPDATE - userId:", userId);

    if (!resumeId) return res.status(400).json({ message: "resumeId is required" });

    let resumeDataCopy = typeof resumeData === "string" ? JSON.parse(resumeData) : structuredClone(resumeData);

    if (image) {
      const imageBufferData = fs.createReadStream(image.path);
      const response = await imageKit.upload({
        file: imageBufferData,
        fileName: "resume.png",
        folder: "user_resumes",
      });
      resumeDataCopy.personal_info.image = response.url;
    }

    const resume = await Resume.findOneAndUpdate(
      { userId, _id: resumeId },
      resumeDataCopy,
      { returnDocument: "after" }
    );

    if (!resume) return res.status(404).json({ message: "Resume not found" });

    return res.status(200).json({ message: "Saved Successfully", resume });
  } catch (error) {
    console.log("UPDATE ERROR:", error.message);
    return res.status(400).json({ message: error.message });
  }
};
