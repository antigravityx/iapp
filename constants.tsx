import React from 'react';
import { Settings, MessageSquare, Play, Trash2, Sliders, Box, Cpu, Zap, CheckCircle2, XCircle } from 'lucide-react';
import { Preset } from './types';

export const ICONS = {
  Settings: <Settings size={18} />,
  Chat: <MessageSquare size={18} />,
  Run: <Play size={18} />,
  Clear: <Trash2 size={16} />,
  Parameters: <Sliders size={16} />,
  Model: <Box size={16} />,
  System: <Cpu size={16} />,
  Presets: <Zap size={16} />,
  Success: <CheckCircle2 size={14} />,
  Error: <XCircle size={14} />
};

export const MODEL_LABELS: Record<string, string> = {
  'gemini-2.5-flash': 'Gemini 2.5 Flash',
  'gemini-flash-lite-latest': 'Gemini 2.5 Flash Lite',
  'gemini-3-pro-preview': 'Gemini 3.0 Pro (Preview)',
  'gemini-2.5-flash-thinking-preview-01-21': 'Gemini 2.5 Flash Thinking'
};

export const SYSTEM_PRESETS: Preset[] = [
  {
    id: 'default',
    name: 'General Assistant',
    systemInstruction: "You are a helpful, expert coding assistant."
  },
  {
    id: 'python-genai',
    name: 'Python GenAI Expert',
    systemInstruction: "You are an expert Python developer. You specialize in creating scripts using the `@google/genai` SDK to manage AI Studio workflows. You write clean, executable Python code to interact with Gemini models."
  },
  {
    id: 'shell-script',
    name: 'Shell Script Expert',
    systemInstruction: "You are an expert in Bash and Shell scripting. You create robust, executable scripts for system automation, CLI tools, and environment management."
  }
];