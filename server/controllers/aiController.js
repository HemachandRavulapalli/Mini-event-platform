const { GoogleGenerativeAI } = require("@google/generative-ai");

const generateDescription = async (req, res) => {
    try {
        const { title } = req.body;

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ message: "Gemini API Key not configured on server" });
        }

        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `Write a captivating, professional event description for an event titled "${title}". Keep it under 100 words. highlighting why people should attend.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        res.json({ description: text });
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ message: "Failed to generate AI description" });
    }
};

module.exports = { generateDescription };
