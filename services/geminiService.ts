import { GoogleGenAI } from "@google/genai";

// Use Flash-Lite for fast, low-latency responses as requested
const TEXT_MODEL_NAME = "gemini-flash-lite-latest";
// Use Imagen for high quality image generation
const IMAGE_MODEL_NAME = "imagen-4.0-generate-001";

// Initialize client
// Note: API Key is injected via process.env.API_KEY automatically
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates text response for the Tech Assistant
 */
export const generateTechResponse = async (
  prompt: string, 
  systemInstruction: string = "You are TechLab, a helpful and futuristic AI assistant for a device information app. Keep answers concise and technical."
): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: TEXT_MODEL_NAME,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });
    
    return response.text || "I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini Text Gen Error:", error);
    throw new Error("Failed to communicate with TechLab AI.");
  }
};

/**
 * Generates a tech-themed image
 */
export const generateTechImage = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
      model: IMAGE_MODEL_NAME,
      prompt: prompt,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      }
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        const base64ImageBytes = response.generatedImages[0].image.imageBytes;
        return `data:image/jpeg;base64,${base64ImageBytes}`;
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Gemini Image Gen Error:", error);
    throw new Error("Failed to generate image.");
  }
};
