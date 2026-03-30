import { create } from 'zustand';

export interface Message {
  id: string;
  role: 'user' | 'ai' | 'system';
  content: string;
  timestamp: number;
}

export interface Chunk {
  id: string;
  source: string;
  score: number;
}

export interface Telemetry {
  routing: string;
  latency: string;
  cost: string;
  tokens: number;
}

interface ChatState {
  messages: Message[];
  isTyping: boolean;
  activeChunks: Chunk[];
  telemetry: Telemetry;
  
  // Actions
  addMessage: (msg: Omit<Message, 'id' | 'timestamp'>) => string;
  updateMessageOutput: (id: string, contentDelta: string) => void;
  setTyping: (isTyping: boolean) => void;
  updateTelemetry: (telemetry: Partial<Telemetry>) => void;
  setChunks: (chunks: Chunk[]) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [
    {
      id: 'welcome-msg',
      role: 'ai',
      content: 'Welcome to the FinDocs AI Compliance Assistant. I am connected to the enterprise RAG pipeline (mapped to 50,000+ internal regulations). How can I assist you?',
      timestamp: Date.now()
    }
  ],
  isTyping: false,
  activeChunks: [],
  telemetry: {
    routing: '-',
    latency: '-',
    cost: '-',
    tokens: 0
  },
  
  addMessage: (msg) => {
    const id = Date.now().toString() + Math.random().toString(36).substring(7);
    set((state) => ({
      messages: [...state.messages, { ...msg, id, timestamp: Date.now() }]
    }));
    return id;
  },
  
  updateMessageOutput: (id, contentDelta) => set((state) => ({
    messages: state.messages.map((msg) => 
      msg.id === id ? { ...msg, content: msg.content + contentDelta } : msg
    )
  })),
  
  setTyping: (isTyping) => set({ isTyping }),
  
  updateTelemetry: (updates) => set((state) => ({
    telemetry: { ...state.telemetry, ...updates }
  })),
  
  setChunks: (activeChunks) => set({ activeChunks })
}));
