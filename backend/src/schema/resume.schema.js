import { z } from "zod";

export const ResumeAnalysisSchema = z.object({
  document: z.object({
    type: z.enum(["resume", "invalid"]),
    title: z.string(),
    message: z.string(),
  }),
  ats: z.object({
    score: z.number().min(0).max(100),
    rating: z.enum(["Excellent", "Very Good", "Good", "Average", "Poor"]),
    reason: z.string(),
  }),

  interviewReadiness: z.object({
    score: z.number().min(0).max(100),
    reason: z.string(),
  }),

  summary: z.string(),

  strengths: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    }),
  ),

  weaknesses: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    }),
  ),

  missingSkills: z.array(
    z.object({
      skill: z.string(),
      importance: z.enum(["High", "Medium", "Low"]),
      reason: z.string(),
    }),
  ),

  writingSuggestions: z.array(
    z.object({
      section: z.string(),
      issue: z.string(),
      suggestion: z.string(),
    }),
  ),

  projectFeedback: z.array(
    z.object({
      projectName: z.string(),
      strengths: z.array(z.string()),
      improvements: z.array(z.string()),
      feedback: z.string(),
    }),
  ),

  actionPlan: z.array(
    z.object({
      priority: z.enum(["High", "Medium", "Low"]),
      action: z.string(),
      reason: z.string(),
    }),
  ),

  overallFeedback: z.string(),
});
