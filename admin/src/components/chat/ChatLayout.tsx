import { ScrollArea } from '@strapi/design-system';
import { ChildrenWrapper } from '../../types/ui.types';
import styled from 'styled-components';

const StyledScrollArea = styled(ScrollArea)`
  width: 100%;
  height: 100vh;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export function ChatLayout({ children }: ChildrenWrapper) {
  return <StyledScrollArea>{children}</StyledScrollArea>;
}
