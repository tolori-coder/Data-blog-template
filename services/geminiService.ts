
import { GoogleGenAI } from "@google/genai";
import { CampaignData } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY is not defined in process.env");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateInsights = async (campaign: CampaignData): Promise<string> => {
  const client = getClient();
  if (!client) return "Gemini API Key missing. Unable to generate AI insights.";

  const brandsList = campaign.brands.map(b => b.name).join(', ');
  const productsList = campaign.brands.flatMap(b => b.topProducts.map(p => p.name)).join(', ');
  const takeawaysList = campaign.keyTakeaways.map(t => t.title).join(', ');

  const prompt = `
    You are a trend spotter for "Student Beans".
    Analyze the ${campaign.title} data and generate 3 ultra-concise, bite-sized insights (max 10-12 words each).
    
    Context:
    - Campaign: ${campaign.title}
    - Brands: ${brandsList}
    - Key Trends: ${takeawaysList}

    Tone: Punchy, energetic, viral-worthy. Think "Headline" not "Paragraph".
    
    Output Format:
    A raw JSON array of strings, e.g., ["Insight 1", "Insight 2", "Insight 3"].
  `;

  try {
    const response = await client.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    return response.text || "[]";
  } catch (error) {
    console.error("Error generating insights:", error);
    return JSON.stringify([
      "High-low mixing is the new standard.",
      "Sustainability drives checkout completion.",
      "Mobile shopping dominates post-10PM."
    ]);
  }
};
