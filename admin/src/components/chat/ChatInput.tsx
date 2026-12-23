import { Flex } from '@strapi/design-system';
import { ChatButtons } from './ChatButtons';
import { ChatTextInput } from './ChatTextInput';
import styled from 'styled-components';
import { Theme } from '../../types/ui.types';
import { useTextareaContext } from '../../provider/TextAreaProvider';

const Wrapper = styled(Flex)<{ $align: 'bottom' | 'center' }>`
  background-color: ${({ theme }: Theme) => theme.colors.neutral0};
  gap: 8px;
  width: 70%;
  border-radius: 8px;
  position: ${({ $align }) => ($align === 'bottom' ? 'absolute' : undefined)};
  bottom: ${({ $align }) => ($align === 'bottom' ? '16px' : undefined)};
  right: ${({ $align }) => ($align === 'bottom' ? '50%' : undefined)};
  transform: ${({ $align }) => ($align === 'bottom' ? 'translateX(50%)' : undefined)};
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
  const { textAreaVariant } = useTextareaContext();
  return (
    <Wrapper
      $align={align}
      direction={textAreaVariant === 'default' ? 'row' : 'column'}
      alignItems={textAreaVariant === 'default' ? 'center' : 'flex-end'}
    >
      <ChatTextInput />
      <ButtonsWrapper>
        <ChatButtons />
      </ButtonsWrapper>
    </Wrapper>
  );
}
