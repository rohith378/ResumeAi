import ai from "../configs/ai.js";

export const checkATSScore = async (req, res) => {
  try {
    const { resumeData } = req.body;

    const response = await ai.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: "You are an ATS resume analyzer. Always respond with valid JSON only, no markdown." },
        { role: "user", content: `Analyze this resume for ATS compatibility. Return ONLY JSON:\n{"score":<0-100>,"missingSections":["..."],"suggestions":["..."]}\n\nResume:\n${JSON.stringify(resumeData)}` },
      ],
    });

    let content = response.choices[0].message.content;
    content = content.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();

    return res.json({ result: JSON.parse(content) });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
