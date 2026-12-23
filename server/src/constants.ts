import { env } from '@strapi/utils';

export const CHAT_API_UID = 'plugin::strapi-ai-plugin.chat';
export const MESSAGES_API_UID = 'plugin::strapi-ai-plugin.message';

// OPENROUTER CONFIGURATION
export const OPENROUTER_API_ENDPOINT = env('OPENROUTER_API_ENDPOINT');
export const OPENROUTER_API_KEY = env('OPENROUTER_API_KEY');
export const OPENROUTER_LLM_ID = env('OPENROUTER_LLM_ID');
