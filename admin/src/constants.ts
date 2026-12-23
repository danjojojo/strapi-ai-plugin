const ID = 'strapi-ai-plugin';

// PLUGIN CONFIGURATION
export const PLUGIN = {
  ID,
  NAME: 'Strapi AI',
  DEFAULT_PATH: `plugins/${ID}`,
};

// TEXTAREA CONFIGURATION
export const TEXTAREA = {
  MAX_HEIGHT: 40, //vh
  MIN_HEIGHT: 56, //px
  PLACEHOLDER: 'Ask about anything',
};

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
