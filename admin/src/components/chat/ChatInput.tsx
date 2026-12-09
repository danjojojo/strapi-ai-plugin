import { Flex } from '@strapi/design-system';
import { ChatButtons } from './ChatButtons';
import { ChatTextInput } from './ChatTextInput';
import styled from 'styled-components';
import { Theme } from '../../types/ui.types';

const Wrapper = styled(Flex)<{ $align: 'bottom' | 'center' }>`
  background-color: ${({ theme }: Theme) => theme.colors.neutral0};
  flex-direction: column;
  gap: 8px;
  width: 100%;
  align-items: flex-end;
  border-radius: 8px;
  position: ${({ $align }) => ($align === 'bottom' ? 'absolute' : undefined)};
  bottom: ${({ $align }) => ($align === 'bottom' ? '16px' : undefined)};
`;

const ButtonsWrapper = styled(Flex)`
  padding: 16px 16px 16px 0px;
  align-items: flex-start;
`;

type ChatInputAlignments = 'bottom' | 'center';

interface ChatInputProps {
  align?: ChatInputAlignments;
}

export function ChatInput({ align = 'center' }: ChatInputProps) {
  return (
    <Wrapper $align={align}>
      <ChatTextInput />
      <ButtonsWrapper>
        <ChatButtons />
      </ButtonsWrapper>
    </Wrapper>
  );
}
