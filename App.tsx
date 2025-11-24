import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import { Message, ModelConfig, DEFAULT_CONFIG } from './types';
import { sendMessageStream, hasValidApiKey } from './services/geminiService';
import { ICONS } from './constants';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [config, setConfig] = useState<ModelConfig>(DEFAULT_CONFIG);
  const [apiConnected, setApiConnected] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check API Key on mount
  useEffect(() => {
    setApiConnected(hasValidApiKey());
  }, []);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    if (!apiConnected) {
        alert("API Key is missing. Please check your environment configuration.");
        return;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    const modelMsgId = (Date.now() + 1).toString();
    const initialModelMsg: Message = {
      id: modelMsgId,
      role: 'model',
      text: '', // Start empty for streaming
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg, initialModelMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const stream = sendMessageStream(userMsg.text, config, messages.length === 0);
      let accumulatedText = '';

      for await (const chunk of stream) {
        if (chunk) {
          accumulatedText += chunk;
          setMessages(prev => 
            prev.map(msg => 
              msg.id === modelMsgId 
                ? { ...msg, text: accumulatedText }
                : msg
            )
          );
        }
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => 
        prev.map(msg => 
          msg.id === modelMsgId 
            ? { ...msg, text: "Failed to generate response. Check your API Key or connection.", isError: true }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("Are you sure you want to clear the conversation?")) {
      setMessages([]);
      // We also trigger a session reset in the service on next send automatically by checking length
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen w-screen bg-vscode-bg text-vscode-fg font-sans overflow-hidden">
      {/* Sidebar Configuration */}
      <Sidebar 
        config={config} 
        setConfig={setConfig} 
        onClearChat={handleClearChat}
        apiConnected={apiConnected}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header */}
        <div className="h-14 border-b border-vscode-border flex items-center px-6 bg-vscode-bg select-none">
          <div className="flex items-center gap-2">
            <span className="text-vscode-blue">{ICONS.Chat}</span>
            <h1 className="font-semibold text-sm tracking-wide">GenAI Studio <span className="text-vscode-text opacity-50 font-normal ml-2">v1.1 (Web/VSCode)</span></h1>
          </div>
        </div>

        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-vscode-text opacity-40 gap-4 select-none">
              <div className="p-6 bg-vscode-sidebar rounded-full">
                <div className="scale-150">{ICONS.Run}</div>
              </div>
              <p className="font-mono text-sm">Select a model or persona and start typing...</p>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto">
              {messages.map(msg => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-vscode-border bg-vscode-bg">
          <div className="max-w-4xl mx-auto relative">
            <div className="relative rounded-lg border border-vscode-border bg-vscode-input shadow-lg focus-within:ring-1 focus-within:ring-vscode-blue focus-within:border-vscode-blue transition-all">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your message here... (Shift+Enter for new line)"
                className="w-full bg-transparent text-vscode-fg placeholder-vscode-text/40 p-4 pr-12 h-32 resize-none focus:outline-none font-mono text-sm"
                disabled={isLoading}
              />
              <button
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className={`
                  absolute bottom-3 right-3 p-2 rounded-md
                  flex items-center justify-center
                  transition-all duration-200
                  ${isLoading || !input.trim() 
                    ? 'bg-vscode-border text-vscode-text cursor-not-allowed opacity-50' 
                    : 'bg-vscode-blue text-white hover:bg-blue-600 shadow-md'
                  }
                `}
              >
                 {isLoading ? (
                   <div className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full" />
                 ) : (
                   ICONS.Run
                 )}
              </button>
            </div>
            <div className="text-center mt-2 text-[10px] text-vscode-text opacity-40">
              Generated content may be inaccurate. Check important info.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default App;