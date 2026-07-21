import { extractPdfText } from "../utils/pdfExtractor.js";
import { analyzeResumeWithAI } from "../services/resume.service.js";

export const analyzeResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Resume PDF is required."
            });
        }

        const resumeText = await extractPdfText(req.file.buffer);
        const analysis = await analyzeResumeWithAI(resumeText);

        return res.status(200).json({
            success: true,
            analysis
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};