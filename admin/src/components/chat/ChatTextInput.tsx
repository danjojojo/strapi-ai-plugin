import { Box, Textarea } from '@strapi/design-system';
import styled from 'styled-components';
import { TEXTAREA } from '../../constants';
import { useMessageContext } from '../../provider/MessageProvider';
import { useTextareaContext } from '../../provider/TextAreaProvider';

const StyledBox = styled(Box)`
  width: 100%;

  & > div,
  & > div:focus-within {
    border: none !important;
    box-shadow: none !important;
    border-radius: 8px;
  }

  & > div > textarea {
    border-radius: 8px;
  }
`;

export function ChatTextInput() {
  const { message } = useMessageContext();
  const { ref, onResize, onEnter } = useTextareaContext();

  return (
    <StyledBox>
      <Textarea
        ref={ref}
        value={message}
        resizable={false}
        onChange={onResize}
        onKeyDown={onEnter}
        placeholder={TEXTAREA.PLACEHOLDER}
        maxHeight={`${TEXTAREA.MAX_HEIGHT}vh`}
        minHeight={`${TEXTAREA.MIN_HEIGHT}px`}
        border="none"
      />
    </StyledBox>
  );
}
