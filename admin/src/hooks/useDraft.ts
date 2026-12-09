import { useRouting } from './useRouting';

export function useDraft() {
  const { chatUid } = useRouting();

  const key = (chatUid: string) => `chat-draft:${chatUid}`;

  function get(): string {
    return localStorage.getItem(key(chatUid || 'new')) ?? '';
  }

  function set(content: string) {
    localStorage.setItem(key(chatUid || 'new'), content);
  }

  function clear() {
    localStorage.removeItem(key(chatUid || 'new'));
  }

  return {
    get,
    set,
    clear,
  };
}
