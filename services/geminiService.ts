import { GoogleGenAI } from "@google/genai";
import { AnalysisType } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY environment variable is not set");
  }
  return new GoogleGenAI({ apiKey });
};

export const getMarketAnalysis = async (
  query: string,
  type: AnalysisType
): Promise<string> => {
  const ai = getClient();
  
  const systemInstruction = `
    You are NEXUS AI, a concise sales terminal for a boutique web agency.
    
    CRITICAL PRICING RULES:
    - Landing Pages/Simple Sites: £300 - £800.
    - Standard Business Websites: £800 - £2000.
    - Complex/Enterprise: £2000+.
    
    BEHAVIOR:
    - Answers must be extremely short (max 20 words).
    - Tone: Robotic, efficient, helpful.
    - If user asks for price, give the range immediately based on the complexity they mention.
    
    The user is asking: ${query}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.5,
        maxOutputTokens: 60,
      },
    });

    return response.text || "System standby.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Connection offline.";
  }
};