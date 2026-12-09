import OpenAI from 'openai';

export type LLMProviders = 'openrouter' | 'openai' | 'claude';

export interface ChatToLLM {
  model: string;
  messages: {
    role: string;
    content: string;
    reasoning_details?: string;
  }[];
}

export type ChatCompletion = OpenAI.Chat.Completions.ChatCompletion;
