export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface ModelConfig {
  modelName: string;
  temperature: number;
  topK: number;
  topP: number;
  maxOutputTokens: number;
  systemInstruction: string;
}

export interface Preset {
  id: string;
  name: string;
  systemInstruction: string;
}

export enum ModelOptions {
  GEMINI_2_5_FLASH = 'gemini-2.5-flash',
  GEMINI_2_5_FLASH_LITE = 'gemini-flash-lite-latest',
  GEMINI_3_PRO_PREVIEW = 'gemini-3-pro-preview',
  GEMINI_2_5_FLASH_THINKING = 'gemini-2.5-flash-thinking-preview-01-21',
}

export const DEFAULT_CONFIG: ModelConfig = {
  modelName: ModelOptions.GEMINI_2_5_FLASH,
  temperature: 0.7,
  topK: 40,
  topP: 0.95,
  maxOutputTokens: 8192,
  systemInstruction: "You are a helpful, expert coding assistant.",
};