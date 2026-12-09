import { IconButton } from '@strapi/design-system';
import { PaperPlane } from '@strapi/icons';
import { useChatContext } from '../../provider/ChatProvider';
import { Stop } from '../icons/Stop';

export function ChatButtons() {
  const { allowedToSend, sendMessageState, submitMessage, stopMessage } = useChatContext();
  return (
    <IconButton
      label={sendMessageState.loading ? 'Stop response' : 'Send message'}
      disabled={!sendMessageState.loading && !allowedToSend}
      onClick={sendMessageState.loading ? stopMessage : submitMessage}
      variant="default"
    >
      {sendMessageState.loading ? <Stop /> : <PaperPlane />}
    </IconButton>
  );
}
