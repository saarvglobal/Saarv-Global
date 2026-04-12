import { GoogleGenAI, Type } from "@google/genai";
import { UserInfo, Response, ReportData, QuestionCategory } from "../types";
import { QUESTIONS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generatePsychometricReport(
  userInfo: UserInfo,
  responses: Response[]
): Promise<ReportData> {
  // Calculate raw scores per category to help Gemini
  const categoryScores: Record<string, { total: number; count: number }> = {};
  
  responses.forEach((resp) => {
    const question = QUESTIONS.find((q) => q.id === resp.questionId);
    if (question) {
      if (!categoryScores[question.category]) {
        categoryScores[question.category] = { total: 0, count: 0 };
      }
      categoryScores[question.category].total += resp.value;
      categoryScores[question.category].count += 1;
    }
  });

  const formattedScores = Object.entries(categoryScores).map(([category, data]) => {
    const percentage = (data.total / (data.count * 5)) * 100;
    return `${category}: ${percentage.toFixed(1)}%`;
  }).join("\n");

  const prompt = `
    Generate a detailed psychometric assessment report for the following user:
    Name: ${userInfo.name}
    Email: ${userInfo.email}
    Mobile: ${userInfo.mobile}
    Purpose of Assessment: ${userInfo.purpose}
    Date of Birth: ${userInfo.dob || "N/A"}
    Qualification: ${userInfo.qualification || "N/A"}
    Gender: ${userInfo.gender || "N/A"}

    Raw Category Scores (calculated from 1-5 Likert scale responses):
    ${formattedScores}

    The report should follow the structure of a professional psychometric profile.
    Include:
    1. Overall career readiness score (0-100).
    2. A brief summary of the user's profile.
    3. Detailed analysis for each of the 10 traits:
       - Growth Mindset
       - Achievement Motivation
       - Emotional Intelligence
       - Logical Thinking
       - Learning Agility
       - Stress Management
       - Adaptability
       - Collaboration & Teamwork
       - Responsibility & Discipline
       - Risk Orientation
    4. For each trait, provide:
       - Interpretation (what the score means for this person)
       - Career Impact (how it affects their professional life)
       - Suggestion (how to improve or leverage this trait)
    5. Best career domains (list of 8-10 domains).
    6. Work environment fit (best vs less suitable).
    7. Career development suggestions (Short, Mid, and Long term).
    8. Personality development plan (3-4 focus areas).
    9. Final career conclusion.
    10. Master's degree options (2-3 specific recommendations with why, careers, and a 1-3 star rating).

    Return the response in strict JSON format.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER },
          summary: { type: Type.STRING },
          traits: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                trait: { type: Type.STRING },
                score: { type: Type.NUMBER },
                interpretation: { type: Type.STRING },
                careerImpact: { type: Type.STRING },
                suggestion: { type: Type.STRING },
              },
              required: ["trait", "score", "interpretation", "careerImpact", "suggestion"],
            },
          },
          bestDomains: { type: Type.ARRAY, items: { type: Type.STRING } },
          workEnvironment: {
            type: Type.OBJECT,
            properties: {
              best: { type: Type.ARRAY, items: { type: Type.STRING } },
              lessSuitable: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["best", "lessSuitable"],
          },
          developmentSuggestions: {
            type: Type.OBJECT,
            properties: {
              shortTerm: { type: Type.ARRAY, items: { type: Type.STRING } },
              midTerm: { type: Type.ARRAY, items: { type: Type.STRING } },
              longTerm: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ["shortTerm", "midTerm", "longTerm"],
          },
          personalityDevelopment: { type: Type.ARRAY, items: { type: Type.STRING } },
          finalConclusion: { type: Type.STRING },
          mastersOptions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                why: { type: Type.ARRAY, items: { type: Type.STRING } },
                careers: { type: Type.ARRAY, items: { type: Type.STRING } },
                rating: { type: Type.NUMBER },
              },
              required: ["title", "why", "careers", "rating"],
            },
          },
        },
        required: [
          "overallScore",
          "summary",
          "traits",
          "bestDomains",
          "workEnvironment",
          "developmentSuggestions",
          "personalityDevelopment",
          "finalConclusion",
          "mastersOptions",
        ],
      },
    },
  });

  return JSON.parse(response.text);
}
