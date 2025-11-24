import React from 'react';
import { ModelConfig, ModelOptions } from '../types';
import { ICONS, MODEL_LABELS, SYSTEM_PRESETS } from '../constants';

interface SidebarProps {
  config: ModelConfig;
  setConfig: React.Dispatch<React.SetStateAction<ModelConfig>>;
  onClearChat: () => void;
  apiConnected: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ config, setConfig, onClearChat, apiConnected }) => {
  
  const handleChange = (field: keyof ModelConfig, value: string | number) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  const handlePresetChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const presetId = e.target.value;
    const preset = SYSTEM_PRESETS.find(p => p.id === presetId);
    if (preset) {
        setConfig(prev => ({ ...prev, systemInstruction: preset.systemInstruction }));
    }
  };

  return (
    <div className="w-80 bg-vscode-sidebar border-r border-vscode-border flex flex-col h-full text-sm">
      <div className="p-4 border-b border-vscode-border font-medium text-vscode-fg flex items-center justify-between">
        <div className="flex items-center gap-2">
           {ICONS.Settings}
           <span>Configuration</span>
        </div>
        <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] border ${apiConnected ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-red-500/10 border-red-500/30 text-red-400'}`}>
            {apiConnected ? ICONS.Success : ICONS.Error}
            <span>{apiConnected ? 'API Connected' : 'No API Key'}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        
        {/* Model Selection */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-vscode-text font-medium text-xs uppercase tracking-wider">
            {ICONS.Model} Model
          </label>
          <select 
            value={config.modelName}
            onChange={(e) => handleChange('modelName', e.target.value)}
            className="w-full bg-vscode-input border border-vscode-border text-vscode-fg p-2 rounded focus:border-vscode-blue focus:outline-none"
          >
            {Object.values(ModelOptions).map(model => (
              <option key={model} value={model}>
                {MODEL_LABELS[model] || model}
              </option>
            ))}
          </select>
        </div>

        {/* System Presets */}
         <div className="space-y-2">
          <label className="flex items-center gap-2 text-vscode-text font-medium text-xs uppercase tracking-wider">
            {ICONS.Presets} Persona
          </label>
          <select 
            onChange={handlePresetChange}
            className="w-full bg-vscode-input border border-vscode-border text-vscode-fg p-2 rounded focus:border-vscode-blue focus:outline-none"
            defaultValue="default"
          >
            {SYSTEM_PRESETS.map(preset => (
              <option key={preset.id} value={preset.id}>
                {preset.name}
              </option>
            ))}
          </select>
        </div>

        {/* System Instruction */}
        <div className="space-y-2">
           <label className="flex items-center gap-2 text-vscode-text font-medium text-xs uppercase tracking-wider">
            {ICONS.System} System Instructions
          </label>
          <textarea
            value={config.systemInstruction}
            onChange={(e) => handleChange('systemInstruction', e.target.value)}
            className="w-full h-32 bg-vscode-input border border-vscode-border text-vscode-fg p-2 rounded focus:border-vscode-blue focus:outline-none resize-none font-mono text-xs"
            placeholder="You are a helpful assistant..."
          />
        </div>

        {/* Parameters */}
        <div className="space-y-4">
          <label className="flex items-center gap-2 text-vscode-text font-medium text-xs uppercase tracking-wider border-b border-vscode-border pb-1">
            {ICONS.Parameters} Parameters
          </label>
          
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Temperature</span>
              <span className="text-vscode-text">{config.temperature}</span>
            </div>
            <input
              type="range"
              min="0"
              max="2"
              step="0.1"
              value={config.temperature}
              onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
              className="w-full h-1 bg-vscode-border rounded-lg appearance-none cursor-pointer accent-vscode-blue"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Top K</span>
              <span className="text-vscode-text">{config.topK}</span>
            </div>
            <input
              type="number"
              value={config.topK}
              onChange={(e) => handleChange('topK', parseInt(e.target.value) || 0)}
              className="w-full bg-vscode-input border border-vscode-border text-vscode-fg p-1 rounded focus:border-vscode-blue focus:outline-none text-xs"
            />
          </div>

           <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Top P</span>
              <span className="text-vscode-text">{config.topP}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={config.topP}
              onChange={(e) => handleChange('topP', parseFloat(e.target.value))}
              className="w-full h-1 bg-vscode-border rounded-lg appearance-none cursor-pointer accent-vscode-blue"
            />
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Max Tokens</span>
              <span className="text-vscode-text">{config.maxOutputTokens}</span>
            </div>
            <input
              type="number"
              value={config.maxOutputTokens}
              onChange={(e) => handleChange('maxOutputTokens', parseInt(e.target.value) || 0)}
              className="w-full bg-vscode-input border border-vscode-border text-vscode-fg p-1 rounded focus:border-vscode-blue focus:outline-none text-xs"
            />
          </div>
        </div>

      </div>

      <div className="p-4 border-t border-vscode-border">
        <button 
          onClick={onClearChat}
          className="flex items-center justify-center gap-2 w-full bg-red-900/30 hover:bg-red-900/50 text-red-200 p-2 rounded transition-colors text-xs font-medium border border-red-900"
        >
          {ICONS.Clear} Clear Conversation
        </button>
      </div>
    </div>
  );
};

export default Sidebar;