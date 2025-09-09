import { forwardRef } from 'react';
import { Text as TamaguiText, TextProps as TamaguiTextProps } from '@tamagui/core';
import { styled } from '@tamagui/core';

const StyledText = styled(TamaguiText, {
  name: 'Text',
  color: '$foreground',
  
  variants: {
    variant: {
      default: {
        fontSize: '$4',
        lineHeight: '$4',
      },
      h1: {
        fontSize: '$8',
        lineHeight: '$8',
        fontWeight: '700',
      },
      h2: {
        fontSize: '$7',
        lineHeight: '$7',
        fontWeight: '600',
      },
      h3: {
        fontSize: '$6',
        lineHeight: '$6',
        fontWeight: '600',
      },
      h4: {
        fontSize: '$5',
        lineHeight: '$5',
        fontWeight: '500',
      },
      body: {
        fontSize: '$4',
        lineHeight: '$4',
      },
      caption: {
        fontSize: '$3',
        lineHeight: '$3',
        color: '$mutedForeground',
      },
      small: {
        fontSize: '$2',
        lineHeight: '$2',
        color: '$mutedForeground',
      },
      large: {
        fontSize: '$5',
        lineHeight: '$5',
      },
    },
    weight: {
      normal: {
        fontWeight: '400',
      },
      medium: {
        fontWeight: '500',
      },
      semibold: {
        fontWeight: '600',
      },
      bold: {
        fontWeight: '700',
      },
    },
    color: {
      default: {
        color: '$foreground',
      },
      muted: {
        color: '$mutedForeground',
      },
      primary: {
        color: '$primary',
      },
      secondary: {
        color: '$secondary',
      },
      success: {
        color: '$success',
      },
      warning: {
        color: '$warning',
      },
      danger: {
        color: '$danger',
      },
    },
    align: {
      left: {
        textAlign: 'left',
      },
      center: {
        textAlign: 'center',
      },
      right: {
        textAlign: 'right',
      },
    },
  } as const,
  
  defaultVariants: {
    variant: 'default',
    weight: 'normal',
    color: 'default',
    align: 'left',
  },
});

export interface TextProps extends TamaguiTextProps {
  variant?: 'default' | 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption' | 'small' | 'large';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'default' | 'muted' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
  align?: 'left' | 'center' | 'right';
  children: React.ReactNode;
}

export const Text = forwardRef<typeof TamaguiText, TextProps>(
  ({ children, ...props }, ref) => {
    return (
      <StyledText ref={ref} {...props}>
        {children}
      </StyledText>
    );
  }
);

Text.displayName = 'Text';