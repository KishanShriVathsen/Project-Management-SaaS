import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    console.log("Gemini key available:", Boolean(apiKey));

    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing!");

      return res.status(500).json({
        error: "Gemini API key is missing",
      });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
    });

    const { message, project, projectContext,taskContext  } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      });
    }
    const prompt = `
You are an AI assistant inside a Project Management SaaS application.

Selected Project: ${project}

Project Data:
${JSON.stringify(projectContext, null, 2)}

Task Data:
${JSON.stringify(taskContext, null, 2)}

User Question:
${message}

Instructions:
1. Answer using the provided project and task data.
2. Never invent tasks, team members, deadlines, or progress.
3. If information is missing, clearly say it is not available.
4. If no tasks are provided, clearly say no task data is available.
5. Keep answers clear and concise.
`;
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return res.status(200).json({
      reply: response.text,
    });

  } catch (error) {
    console.error("Gemini API Error:", error);

    return res.status(500).json({
      error: "Failed to generate response",
    });
  }
}