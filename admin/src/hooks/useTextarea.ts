import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import { TEXTAREA } from '../constants';
import { useMessageContext } from '../provider/MessageProvider';
import { useRouting } from './useRouting';
import { useDraftContext } from '../provider/DraftProvider';

export function useTextarea() {
  const draft = useDraftContext();
  const { chatUid } = useRouting();
  const { allowedToSend, message, setMessage, submitMessage } = useMessageContext();

  const ref = useRef<HTMLTextAreaElement>(null);
  const [textAreaVariant, setTextAreaVariant] = useState<'default' | 'tall'>('default');

  const textareaHeight = {
    update: () => {
      const element = ref.current;
      if (!element) return;
      element.style.height = `${Math.max(element.scrollHeight, TEXTAREA.MIN_HEIGHT)}px`;
      const elementHeight = Number(String(element.style.height).replace('px', ''));
      setTextAreaVariant(elementHeight > TEXTAREA.MIN_HEIGHT ? 'tall' : 'default');
    },
    reset: () => {
      const element = ref.current;
      if (!element) return;

      element.style.height = `${TEXTAREA.MIN_HEIGHT}px`;
      setTextAreaVariant('default');
    },
  };

  function onEnter(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();

      if (allowedToSend) {
        submitMessage();
        textareaHeight.reset();
      }
    }
  }

  function onResize(event: ChangeEvent<HTMLTextAreaElement>) {
    const message = event.target.value;
    setMessage(message);

    if (message === '') {
      draft.clear();
      textareaHeight.reset();
    } else {
      draft.set(message);
      textareaHeight.update();
    }
  }

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    element.style.height = textAreaVariant === 'default' ? '0px' : 'auto';
  }, [ref.current, message, chatUid]);

  return {
    ref,
    onEnter,
    onResize,
    textAreaVariant,
  };
}
