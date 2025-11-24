import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message } from '../types';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === 'model';
  
  return (
    <div className={`flex w-full mb-6 ${isModel ? 'justify-start' : 'justify-end'}`}>
      <div 
        className={`
          max-w-[85%] rounded-lg p-4 
          ${isModel ? 'bg-vscode-bg border border-vscode-border' : 'bg-vscode-blue/10 border border-vscode-blue/30'}
        `}
      >
        <div className="flex items-center gap-2 mb-2 border-b border-vscode-border pb-2">
          <span className={`text-xs font-bold uppercase ${isModel ? 'text-blue-400' : 'text-green-400'}`}>
            {isModel ? 'Gemini' : 'User'}
          </span>
          <span className="text-[10px] text-vscode-text opacity-50">
            {new Date(message.timestamp).toLocaleTimeString()}
          </span>
        </div>
        
        <div className="prose prose-invert prose-sm max-w-none text-vscode-fg leading-relaxed break-words font-sans">
          {message.isError ? (
            <span className="text-red-400 italic">Error: {message.text}</span>
          ) : (
            <ReactMarkdown
              components={{
                code({ className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  const isInline = !match;
                  return isInline ? (
                    <code className="bg-vscode-input px-1 py-0.5 rounded text-red-300 font-mono text-sm" {...props}>
                      {children}
                    </code>
                  ) : (
                    <div className="relative group my-4">
                        <div className="absolute top-0 right-0 bg-vscode-sidebar text-xs px-2 py-1 rounded-bl text-vscode-text opacity-50">
                            {match ? match[1] : 'code'}
                        </div>
                        <code className="block bg-[#0e0e0e] p-4 rounded-md border border-vscode-border font-mono text-sm overflow-x-auto" {...props}>
                        {children}
                        </code>
                    </div>
                  );
                }
              }}
            >
              {message.text}
            </ReactMarkdown>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
