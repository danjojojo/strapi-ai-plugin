import { Box, LinkButton, Typography } from '@strapi/design-system';
import React, { memo, type MouseEvent } from 'react';
import { renderTextSafely } from '../../utils/string';
import styled from 'styled-components';
interface SidebarListItemProps {
  active: boolean;
  href: string;
  label: string;
  onClick: (e: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) => void;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
}

const StyledTypography = styled(Typography)`
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const OverlayFadeBox = styled(Box)<{ active: boolean }>`
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  height: 80%;
  width: 10%;
  background-color: ${({ theme, active }) =>
    active ? theme.colors.neutral100 : theme.colors.neutral0};
  mask-image: linear-gradient(to right, transparent, black 50%);

  transition: background-color 120ms cubic-bezier(0.25, 0.46, 0.45, 0.94);

  a:hover & {
    background-color: ${({ theme }) => theme.colors.neutral100};
    width: 20%;
  }

  a:active & {
    background-color: ${({ theme }) => theme.colors.neutral150};
    width: 20%;
  }
`;

function SidebarListItemBase({
  active,
  href,
  label,
  onClick,
  startIcon,
  endIcon,
}: SidebarListItemProps) {
  return (
    <Box
      width="100%"
      maxWidth="207px"
      borderRadius="4px"
      background={active ? 'neutral100' : undefined}
      overflow="hidden"
      position="relative"
    >
      <LinkButton
        variant="ghost"
        width="100%"
        justifyContent="flex-start"
        href={href}
        onClick={onClick}
        padding="8px"
        paddingLeft="8px"
        paddingRight="8px"
        startIcon={startIcon}
        endIcon={endIcon}
        overflow="hidden"
        position="relative"
      >
        <OverlayFadeBox active={active} />
        <StyledTypography
          variant="omega"
          textAlign="left"
          textColor={active ? 'primary600' : 'neutral1000'}
          fontWeight={active ? 600 : 400}
        >
          {renderTextSafely({ value: label, options: { noTags: true, noAttrs: true } })}
        </StyledTypography>
      </LinkButton>
    </Box>
  );
}

export const SidebarListItem = memo(SidebarListItemBase);
