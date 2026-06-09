export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatRequest {
  messages: Message[];
  model: string;
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

export interface ProviderConfig {
  baseUrl: string;
  apiKey?: string;
}

export const providers: Record<string, ProviderConfig> = {
  openai: { baseUrl: 'https://api.openai.com/v1' },
  ollama: { baseUrl: 'http://localhost:11434/v1' }, // Ollama now has OpenAI compatibility layer
  lmstudio: { baseUrl: 'http://localhost:1234/v1' },
  openrouter: { baseUrl: 'https://openrouter.ai/api/v1' },
  together: { baseUrl: 'https://api.together.xyz/v1' },
};

export async function* streamChat(
  providerKey: string,
  config: ProviderConfig,
  request: ChatRequest
): AsyncGenerator<string, void, unknown> {
  const provider = providers[providerKey] || { baseUrl: config.baseUrl };
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (config.apiKey) {
    headers['Authorization'] = `Bearer ${config.apiKey}`;
  }

  const response = await fetch(`${provider.baseUrl}/chat/completions`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ ...request, stream: true }),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }

  const reader = response.body?.getReader();
  const decoder = new TextDecoder('utf-8');

  if (!reader) throw new Error('No readable stream returned');

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n').filter((line) => line.trim() !== '');

    for (const line of lines) {
      if (line === 'data: [DONE]') return;
      if (line.startsWith('data: ')) {
        try {
          const data = JSON.parse(line.slice(6));
          if (data.choices && data.choices.length > 0) {
            const delta = data.choices[0].delta?.content;
            if (delta) {
              yield delta;
            }
          }
        } catch (e) {
          console.error('Error parsing stream chunk:', e);
        }
      }
    }
  }
}
