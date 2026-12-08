'use client';

import type { ReactNode } from 'react';
import type { SxProps, Theme } from '@mui/material/styles';
import type { ButtonProps } from '@mui/material/Button';

import Button from '@mui/material/Button';
import MuiLink from '@mui/material/Link';

type AppLinkProps = {
  href: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
};

export function AppLink({ href, children, sx }: AppLinkProps) {
  return (
    <MuiLink href={href} sx={sx}>
      {children}
    </MuiLink>
  );
}

type AppLinkButtonProps = Omit<ButtonProps, 'component' | 'href'> & {
  href: string;
};

export function AppLinkButton({ href, ...props }: AppLinkButtonProps) {
  return <Button href={href} {...props} />;
}
