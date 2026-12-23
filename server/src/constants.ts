import { env } from '@strapi/utils';

export const CHAT_API_UID = 'plugin::strapi-ai-plugin.chat';
export const MESSAGES_API_UID = 'plugin::strapi-ai-plugin.message';

// OPENROUTER CONFIGURATION
export const OPENROUTER_API_ENDPOINT = env('OPENROUTER_API_ENDPOINT');
export const OPENROUTER_API_KEY = env('OPENROUTER_API_KEY');
export const OPENROUTER_LLM_ID = env('OPENROUTER_LLM_ID');

// DOMPURIFY SANITIZE OPTIONS
export const DOMPURIFY_ALLOWLIST = (() => {
  return {
    TAGS: [
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'p',
      'br',
      'hr',
      'strong',
      'em',
      'del',
      'ul',
      'ol',
      'li',
      'blockquote',
      'code',
      'pre',
      'a',
      'table',
      'thead',
      'tbody',
      'tr',
      'th',
      'td',
    ],
    ATTRS: ['href'],
  };
})();
