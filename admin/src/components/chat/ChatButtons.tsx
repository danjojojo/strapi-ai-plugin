import { IconButton } from '@strapi/design-system';
import { PaperPlane } from '@strapi/icons';
import { useMessageContext } from '../../provider/MessageProvider';
import { Stop } from '../icons/Stop';

export function ChatButtons() {
  const { allowedToSend, sendMessageState, submitMessage, stopMessage } = useMessageContext();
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
