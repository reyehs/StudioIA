import { GoogleGenAI } from "@google/genai";

interface GenerateVideoParams {
  prompt: string;
  objective: string;
  platform: string;
  visualStyle: string;
  resolution: "720p" | "1080p" | "4K";
  aspectRatio: "16:9" | "9:16" | "1:1";
  onProgress?: (progress: number, status: string) => void;
}

export const generateVideoContent = async ({
  prompt,
  objective,
  platform,
  visualStyle,
  resolution,
  aspectRatio,
  onProgress
}: GenerateVideoParams): Promise<string> => {
  // Use import.meta.env for Vite instead of process.env
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key is not defined. Please check your .env file.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  if (onProgress) onProgress(30, 'Procesando con Veo 3.1...');
  
  const fullPrompt = `${prompt}. Objetivo: ${objective}. Plataforma: ${platform}. Estilo: ${visualStyle}.`;
  
  // Convert settings for the API
  const apiResolution = resolution === "4K" ? "1080p" : resolution;
  const apiAspectRatio = aspectRatio === "1:1" ? "16:9" : aspectRatio;

  let operation = await (ai.models as any).generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: fullPrompt,
    config: {
      numberOfVideos: 1,
      resolution: apiResolution,
      aspectRatio: apiAspectRatio
    }
  });

  let currentProgress = 30;
  while (!operation.done) {
    currentProgress = Math.min(currentProgress + 5, 95);
    if (onProgress) onProgress(currentProgress, 'Renderizando fotogramas...');
    await new Promise(resolve => setTimeout(resolve, 8000));
    operation = await (ai as any).operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  if (!downloadLink) {
    throw new Error("No video generated");
  }

  if (onProgress) onProgress(100, '¡Completado!');
  
  return downloadLink;
};
