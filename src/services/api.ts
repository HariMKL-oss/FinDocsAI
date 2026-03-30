import { useChatStore } from '../store/chatStore';

export const simulateChatStream = async (query: string) => {
  const { addMessage, updateMessageOutput, setTyping, updateTelemetry, setChunks } = useChatStore.getState();
  
  // Create user message
  addMessage({ role: 'user', content: query });
  setTyping(true);

  updateTelemetry({
    routing: 'Analyzing...',
    latency: '...',
    cost: '...',
    tokens: 0,
  });

  const aiMessageId = addMessage({ role: 'ai', content: '' });

  try {
    const response = await fetch('http://localhost:8000/api/chat/stream', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (!response.body) throw new Error('No body in response');

    const reader = response.body.getReader();
    const decoder = new TextDecoder('utf-8');
    let done = false;

    while (!done) {
      const { value, done: readerDone } = await reader.read();
      done = readerDone;
      if (value) {
        const chunkStr = decoder.decode(value, { stream: true });
        // The SSE format lines look like: data: {"type": ...}\r\n\r\n
        const lines = chunkStr.split('\n');
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const dataStr = line.replace('data: ', '').trim();
              if (!dataStr) continue;
              
              const payload = JSON.parse(dataStr);
              
              if (payload.type === 'metadata') {
                setChunks(payload.chunks);
                updateTelemetry(payload.telemetry);
              } else if (payload.type === 'content') {
                updateMessageOutput(aiMessageId, payload.delta);
                if (payload.telemetry) {
                    updateTelemetry(payload.telemetry);
                }
              } else if (payload.type === 'done') {
                if (payload.telemetry) {
                    updateTelemetry(payload.telemetry);
                }
                setTyping(false);
              }
            } catch (err) {
              console.error('JSON parse error from SSE:', line, err);
            }
          }
        }
      }
    }
  } catch (error) {
    console.error('Streaming error:', error);
    updateMessageOutput(aiMessageId, '\n\n**Error:** Failed to connect to backend.');
    setTyping(false);
  }
};
