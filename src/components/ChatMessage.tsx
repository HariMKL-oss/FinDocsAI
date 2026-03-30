import React from 'react';
import ReactMarkdown from 'react-markdown';

export interface ChatMessageProps {
  id: string;
  role: 'user' | 'ai';
  content: string;
  isStreaming?: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ role, content, isStreaming }) => {
  return (
    <div className={`message ${role}`}>
      <div className="avatar">{role === 'ai' ? 'AI' : 'HM'}</div>
      <div className="content">
        {role === 'ai' ? (
          <ReactMarkdown>{content}</ReactMarkdown>
        ) : (
          content
        )}
        {isStreaming && <span className="cursor-blink"></span>}
      </div>
    </div>
  );
};
