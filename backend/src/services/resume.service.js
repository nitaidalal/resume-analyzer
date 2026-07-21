import { ai } from "../config/gemini.js";
import { resumePrompt } from "../prompts/resume.prompt.js";
import { ResumeAnalysisSchema } from "../schema/resume.schema.js";
import { z } from "zod";

export const analyzeResumeWithAI = async (resumeText) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",

      contents: resumePrompt(resumeText),

      config: { 
        responseMimeType: "application/json",

        responseJsonSchema: z.toJSONSchema(ResumeAnalysisSchema),
      },
    });

    const parsedResponse = JSON.parse(response.text);

    const validationResult = ResumeAnalysisSchema.safeParse(parsedResponse);

    if (!validationResult.success) {
      console.error(validationResult.error.flatten());

      throw new Error("Gemini returned an invalid response.");
    }

    return validationResult.data;
  } catch (error) {
    console.error("Resume Analysis Error:", error);

    throw error;
  }
};
