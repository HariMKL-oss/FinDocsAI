import React, { useState, useEffect, useRef } from 'react';
import './index.css';
import './App.css';
import { useChatStore } from './store/chatStore';
import { simulateChatStream } from './services/api';
import { RagPanel } from './components/RagPanel';
import { ChatMessage } from './components/ChatMessage';
import { Send } from 'lucide-react';

function App() {
  const { messages, isTyping } = useChatStore();
  const [inputTitle, setInputTitle] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!inputTitle.trim() || isTyping) return;
    const query = inputTitle.trim();
    setInputTitle('');
    simulateChatStream(query);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="layout-container">
      <nav className="sidebar glass-panel">
        <div className="sidebar-header">
          <h2>FinDocs AI</h2>
          <span className="badge">v2.1.0</span>
        </div>
        <div className="sidebar-nav">
          <button className="nav-item active">New Chat</button>
          <button className="nav-item">History</button>
          <button className="nav-item">Compliance Settings</button>
        </div>
      </nav>
      
      <main className="chat-area">
        <div className="chat-header glass-panel">
          <h3>Querying: BSA/AML Guidelines</h3>
        </div>
        
        <div className="message-feed">
          {messages.map(msg => (
            <ChatMessage 
              key={msg.id}
              id={msg.id}
              role={msg.role as any}
              content={msg.content}
              isStreaming={isTyping && msg.role === 'ai' && msg.id === messages[messages.length - 1].id}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="input-area glass-panel">
          <textarea 
            placeholder="Ask about compliance policies..." 
            rows={1} 
            value={inputTitle}
            onChange={(e) => setInputTitle(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={handleSend} disabled={isTyping || !inputTitle.trim()}>
            <Send size={18} />
          </button>
        </div>
      </main>

      <RagPanel />
    </div>
  );
}

export default App;
