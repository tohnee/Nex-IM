
import { GoogleGenAI } from "@google/genai";
import type { GroundingSource } from '../types';
import { ModelType } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface BotResponse {
    text: string;
    sources?: GroundingSource[];
}

export async function generateChatResponse(prompt: string, modelType: ModelType): Promise<BotResponse> {
  let modelName: string;
  let config: any = {};
  
  switch (modelType) {
    case ModelType.FlashWithSearch:
      modelName = 'gemini-2.5-flash';
      config.tools = [{ googleSearch: {} }];
      break;
    case ModelType.ProWithThinking:
      modelName = 'gemini-2.5-pro';
      config.config = { thinkingConfig: { thinkingBudget: 32768 } };
      break;
    case ModelType.Flash:
    default:
      modelName = 'gemini-2.5-flash';
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      ...config,
    });
    
    const text = response.text;
    let sources: GroundingSource[] | undefined;

    if (modelType === ModelType.FlashWithSearch) {
        const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
        if (groundingChunks) {
            sources = groundingChunks
                .map(chunk => chunk.web)
                .filter((web): web is { uri: string; title: string; } => !!web && !!web.uri && !!web.title);
        }
    }

    return { text, sources };

  } catch (error) {
    console.error(`Error calling Gemini API with model ${modelName}:`, error);
    throw new Error('Failed to get response from AI model.');
  }
}
