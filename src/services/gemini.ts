import { GoogleGenAI, GenerateContentResponse, Modality, Type } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

export const getGeminiModel = (modelName: string = "gemini-3-flash-preview") => {
  // Use process.env.GEMINI_API_KEY for free models
  // For paid models (like Pro Image), the platform injects the selected key into process.env.API_KEY
  const key = (modelName.includes('pro') || modelName.includes('3.1')) 
    ? (process.env.API_KEY || process.env.GEMINI_API_KEY) 
    : process.env.GEMINI_API_KEY;

  if (!key) throw new Error("API Key is not defined");
  const ai = new GoogleGenAI({ apiKey: key });
  return ai;
};

export const generateChatResponse = async (prompt: string, history: { role: "user" | "model", parts: { text: string }[] }[] = []) => {
  const ai = getGeminiModel();
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction: "Eres StudioIA, un asistente virtual experto en inteligencia artificial, automatización y tecnología. Tu tono es profesional, futurista y servicial. Responde siempre en español.",
    },
    history: history,
  });

  const response = await chat.sendMessage({ message: prompt });
  return response.text;
};

export const generateImage = async (prompt: string, size: "1K" | "2K" | "4K" = "1K") => {
  const ai = getGeminiModel("gemini-3-pro-image-preview");
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [
        {
          text: prompt,
        },
      ],
    },
    config: {
      imageConfig: {
            aspectRatio: "1:1",
            imageSize: size
        },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image generated");
};
