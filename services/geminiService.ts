import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { ModelConfig } from "../types";

// Check if API key exists
export const hasValidApiKey = () => !!process.env.API_KEY;

// Helper to get the AI client
const getAiClient = () => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// We store the chat session in memory for this simple implementation.
// In a real app, you might manage this via React State/Ref purely.
let chatSession: Chat | null = null;
let currentConfig: ModelConfig | null = null;

export const initializeChat = (config: ModelConfig) => {
  const ai = getAiClient();
  
  // Create a new chat session with the provided config
  chatSession = ai.chats.create({
    model: config.modelName,
    config: {
      temperature: config.temperature,
      topK: config.topK,
      topP: config.topP,
      maxOutputTokens: config.maxOutputTokens,
      systemInstruction: config.systemInstruction,
    },
  });
  
  currentConfig = config;
  return chatSession;
};

export const sendMessageStream = async function* (
  message: string, 
  config: ModelConfig,
  resetSession: boolean = false
) {
  // Re-initialize if config changed or reset requested or no session exists
  if (
    !chatSession || 
    resetSession || 
    JSON.stringify(config) !== JSON.stringify(currentConfig)
  ) {
    initializeChat(config);
  }

  if (!chatSession) throw new Error("Failed to initialize chat session");

  try {
    const responseStream = await chatSession.sendMessageStream({ message });

    for await (const chunk of responseStream) {
       const c = chunk as GenerateContentResponse;
       yield c.text;
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};